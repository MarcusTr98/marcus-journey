"use client";
import { useFrame, useThree } from "@react-three/fiber";
import { nightWeight, skyAt } from "./daylight";
import { useRef } from "react";
import * as THREE from "three";
import Skyline from "./Skyline";
import Car from "./Car";
import Road, {
  milestoneCurveProgress,
  minorLearningCurveProgress,
  routeCurve,
  videoLearningCurveProgress,
} from "./Road";
import WorldEnvironment from "./Environment";
import { useJourneyStore } from "@/stores/journeyStore";
import { isSmallStation } from "@/data/journeyPath";
import { milestones } from "@/data/milestones";

const STABLE_CAMERA_OFFSET = new THREE.Vector3(8.4, 7.4, 10.8);
const STABLE_FOCUS_OFFSET = new THREE.Vector3(0, 0.9, -0.6);
const FINISH_CAMERA = new THREE.Vector3(5.6, 5.55, 12.6);
const FINISH_FOCUS = new THREE.Vector3(1.05, 1.85, -3.8);
const MAX_PROGRESS_PER_SECOND = 0.052;
export default function MarcusJourneyScene() {
  const sun = useRef<THREE.DirectionalLight>(null);
  const car = useRef<THREE.Group>(null);
  const focus = useRef(new THREE.Vector3(0, 0, 0));
  const actualProgress = useRef(0);
  const minorLearningTriggered = useRef(false);
  const videoLearningTriggered = useRef(false);
  const { camera, scene, invalidate } = useThree();
  const scratch = useRef(Array.from({ length: 5 }, () => new THREE.Vector3()));
  const slowFrames = useRef(0);
  useFrame(({ viewport, setDpr }, delta) => {
    // Ignore idle periods on the demand-driven canvas.
    if (delta > 0.045 && delta < 0.65) slowFrames.current++;
    else slowFrames.current = 0;
    if (slowFrames.current === 10 && viewport.dpr > 0.8) {
      setDpr(0.8);
    }
    if (!car.current) return;
    delta = Math.min(delta, 0.08);
    const journeyState = useJourneyStore.getState();
    const { progress } = journeyState;
    if (journeyState.requestedMilestone !== null) {
      const requestedIndex = journeyState.requestedMilestone;
      actualProgress.current = milestoneCurveProgress[requestedIndex];
      // A direct jump should not replay rewards from earlier stops.
      minorLearningTriggered.current = actualProgress.current >= minorLearningCurveProgress;
      videoLearningTriggered.current = actualProgress.current >= videoLearningCurveProgress;
      journeyState.setProgress(actualProgress.current);
      journeyState.setCurrentMilestone(requestedIndex);
      journeyState.setNavigationPinned(true);
      journeyState.requestMilestone(null);
    }
    const nextIndex = journeyState.currentMilestone + 1;
    const nextCheckpoint = milestoneCurveProgress[nextIndex];
    const drivingForward = progress > actualProgress.current;

    if (!journeyState.navigationPinned && journeyState.requestedMilestone === null) {
      const dampedProgress = THREE.MathUtils.damp(actualProgress.current, progress, 4.2, delta);
      const checkpointDistance =
        drivingForward && nextCheckpoint !== undefined
          ? nextCheckpoint - actualProgress.current
          : Number.POSITIVE_INFINITY;
      const approachFactor = THREE.MathUtils.smoothstep(checkpointDistance, 0.0015, 0.018);
      const maxStep =
        MAX_PROGRESS_PER_SECOND * THREE.MathUtils.lerp(0.34, 1, approachFactor) * delta;
      const proposed =
        actualProgress.current +
        THREE.MathUtils.clamp(dampedProgress - actualProgress.current, -maxStep, maxStep);

      const reachesMinorCheckpoint =
        drivingForward &&
        journeyState.currentMilestone === 2 &&
        !minorLearningTriggered.current &&
        progress >= minorLearningCurveProgress &&
        proposed >= minorLearningCurveProgress - 0.00035;
      const reachesVideoCheckpoint =
        drivingForward &&
        journeyState.currentMilestone === 2 &&
        minorLearningTriggered.current &&
        !videoLearningTriggered.current &&
        progress >= videoLearningCurveProgress &&
        proposed >= videoLearningCurveProgress - 0.00035;
      if (reachesMinorCheckpoint) {
        actualProgress.current = minorLearningCurveProgress;
        minorLearningTriggered.current = true;
        journeyState.triggerMinorUpgrade();
        journeyState.setProgress(minorLearningCurveProgress);
        journeyState.setNavigationPinned(true);
      } else if (reachesVideoCheckpoint) {
        actualProgress.current = videoLearningCurveProgress;
        videoLearningTriggered.current = true;
        journeyState.triggerMinorUpgrade();
        journeyState.setProgress(videoLearningCurveProgress);
        journeyState.setNavigationPinned(true);
      } else if (
        drivingForward &&
        nextCheckpoint !== undefined &&
        progress >= nextCheckpoint &&
        proposed >= nextCheckpoint - 0.00035
      ) {
        actualProgress.current = nextCheckpoint;
        journeyState.setCurrentMilestone(nextIndex);
        journeyState.setProgress(nextCheckpoint);
        journeyState.setNavigationPinned(true);
      } else {
        actualProgress.current = proposed;
      }
    }
    const p = THREE.MathUtils.clamp(actualProgress.current, 0, 0.998);
    // A small margin prevents rounding at a pinned stop from undoing the upgrade.
    if (
      !drivingForward &&
      journeyState.requestedMilestone === null &&
      journeyState.currentMilestone >= 0 &&
      p < milestoneCurveProgress[journeyState.currentMilestone] - 0.006
    ) {
      journeyState.setCurrentMilestone(journeyState.currentMilestone - 1);
    }
    // Blend the sky along the road, including when returning to a previous chapter.
    if (scene.background instanceof THREE.Color) {
      skyAt(p, scene.background);
      if (sun.current) sun.current.intensity = 3.15 - nightWeight(p) * 1.85;
      scene.fog?.color.copy(scene.background);
    }
    if (p >= minorLearningCurveProgress && !minorLearningTriggered.current) {
      minorLearningTriggered.current = true;
      journeyState.triggerMinorUpgrade();
    } else if (p < minorLearningCurveProgress - 0.006) {
      minorLearningTriggered.current = false;
    }
    if (p < videoLearningCurveProgress - 0.006) videoLearningTriggered.current = false;
    if (Math.abs(journeyState.vehicleProgress - p) > 0.00025) {
      journeyState.setVehicleProgress(p);
    }
    const point = routeCurve.getPointAt(p, scratch.current[0]);
    const tangent = routeCurve.getTangentAt(p, scratch.current[1]);
    car.current.position.copy(point);
    const desiredRotation = Math.atan2(tangent.x, tangent.z);
    const angleDelta = Math.atan2(
      Math.sin(desiredRotation - car.current.rotation.y),
      Math.cos(desiredRotation - car.current.rotation.y),
    );
    car.current.rotation.y += angleDelta * (1 - Math.exp(-delta * 7));
    const target = scratch.current[2].copy(point).add(STABLE_CAMERA_OFFSET);
    target.x += tangent.x * 1.25;
    target.y -= Math.abs(tangent.x) * 0.8;
    const stableFocus = scratch.current[3].copy(point).add(STABLE_FOCUS_OFFSET);
    if (camera instanceof THREE.PerspectiveCamera) {
      const portrait = THREE.MathUtils.clamp((1 - camera.aspect) * 2, 0, 1);
      camera.fov = THREE.MathUtils.damp(camera.fov, 41 + portrait * 14, 3.5, delta);
      // Frame both the car and the landmark in a narrow viewport.
      if (
        portrait &&
        journeyState.currentMilestone >= 0 &&
        !isSmallStation(milestones[journeyState.currentMilestone].id)
      ) {
        const i = journeyState.currentMilestone;
        const weight =
          1 - THREE.MathUtils.smoothstep(Math.abs(p - milestoneCurveProgress[i]), 0.002, 0.036);
        stableFocus.x += (i % 2 ? 1 : -1) * portrait * weight * 1.95;
      }
      // Settle behind the car once the last stop is in the rear-view mirror.
      const arrival = THREE.MathUtils.smoothstep(
        p,
        milestoneCurveProgress[milestones.length - 1] + 0.012,
        0.994,
      );
      target.lerp(scratch.current[4].copy(point).add(FINISH_CAMERA), arrival);
      stableFocus.lerp(scratch.current[4].copy(point).add(FINISH_FOCUS), arrival);
      target.x -= portrait * arrival * 2.65;
      stableFocus.x -= portrait * arrival * 0.46;
      stableFocus.y -= portrait * arrival * 2.3;
      camera.updateProjectionMatrix();
    }
    camera.position.lerp(target, 1 - Math.exp(-delta * 2.1));
    focus.current.lerp(stableFocus, 1 - Math.exp(-delta * 2.8));
    camera.lookAt(focus.current);
    if (
      camera.position.distanceToSquared(target) > 0.001 ||
      focus.current.distanceToSquared(stableFocus) > 0.001 ||
      (journeyState.started && Math.abs(actualProgress.current - progress) > 0.00003)
    ) {
      invalidate();
    }
  });
  return (
    <>
      <color attach="background" args={["#ffb58a"]} />
      <fog attach="fog" args={["#ffb58a", 16, 48]} />
      <ambientLight intensity={0.72} />
      <directionalLight ref={sun} position={[8, 14, 6]} color="#ffd0ac" intensity={3.15} />
      <hemisphereLight args={["#d9efff", "#774563", 0.68]} />
      <Skyline />
      <Road />
      <WorldEnvironment />
      <Car groupRef={car} />
    </>
  );
}
