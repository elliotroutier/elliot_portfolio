---
layout: post
title: Semi-Active MR Damper – System Simulation and Control Coursework
description: For my System Simulation and Control module at the University of Bath, I built a Simscape model of Green Bath Racing's Shell Eco-marathon prototype and designed skyhook and groundhook controllers for a magnetorheological (MR) damper, to find out whether semi-active damping could save energy.
skills:
  - MATLAB/Simulink
  - Simscape Multiphysics
  - Control Systems
  - Bayesian Optimisation
  - Vehicle Dynamics
  - Energy Analysis
category: work
group: Control & Simulation
order: 1
cover: /assets/images/covers/mr-damper.webp
cover-fit: contain
---

## 🛠️ Project Overview

Green Bath Racing's Shell Eco-marathon prototype has no suspension, so its driven wheel can leave the road over bumps and waste drive energy in wheelspin. This coursework asked a simple question with a non-obvious answer: could a semi-active damper recover that energy, or would it cost more than it saves? I built the model, designed the controllers and ran the optimisation to find out.

---

## 🎯 Objectives

- Build a quarter-car model of the prototype's driven wheel, with the driver as a separate mass  
- Capture wheel lift-off, wheel spin and tyre slip, and close the energy balance  
- Model an MR damper as a coupled electrical, magnetic and mechanical network  
- Implement skyhook and groundhook controllers and tune them using Bayesian optimisation  
- Quantify the net energy saving, including coil power, over burn and coast cycles

---

## 🧪 System Overview

The supplied quarter-car model used a linear tyre, a step road input and had no energy accounting, so I rebuilt it in Simscape as a three-mass multibody model of the wheel, chassis and driver.

### Model Improvements:
- Chassis stiffness and damping replace the suspension, since frame flex is the car's only compliance  
- Driver modelled as a separate 25 kg spring–damper mass, based on seated-body data  
- Compression-only tyre contact, so the wheel can actually leave the road  
- ISO 8608 Class A road with a 20 mm bump and a 15 mm dip, driven at a constant 20 km/h  
- Energy meters on every element, with the energy balance closing to within 1.0 J

<figure class="wide">
  <img src="/assets/images/projects/mr-damper/multibody-model.png" alt="Simscape multibody model of the quarter car" loading="lazy">
  <figcaption>Simscape multibody model: road, tyre, wheel, chassis and driver, with the sensing, controller, damper and energy accounting subsystems.</figcaption>
</figure>

<figure>
  <img src="/assets/images/projects/mr-damper/road-profile.png" alt="Road profile with a 20 mm bump and a 15 mm dip" loading="lazy">
  <figcaption>Road profile: ISO 8608 Class A roughness with two half-cosine bumps over 100 m.</figcaption>
</figure>

---

## 🧲 MR Damper and Controller Design

I selected a LORD RD-1097-01 magnetorheological damper for its low off-state force and modelled it as three coupled Simscape domains rather than a single equation. The coil current drives an electromagnetic converter, the magnetic field across the fluid gap sets the fluid's yield stress, and that yield force acts in parallel with a viscous damper in the mechanical network. The coil's lag and electrical energy therefore emerge from the physics rather than being imposed.

Two control laws set the coil current:
- **Skyhook** – targets body motion, as if a damper connected the chassis to a fixed reference  
- **Groundhook** – targets wheel motion, aiming more directly at road holding  

Both only switch the coil on when the damper's force would oppose the target motion and exceed a minimum useful force.

<figure class="wide">
  <img src="/assets/images/projects/mr-damper/coil-electromagnetic.png" alt="Electromagnetic subsystem of the MR damper model" loading="lazy">
  <figcaption>Electromagnetic subsystem of the multiphysics MR damper: the coil circuit drives the magnetic flux across the MR fluid gap.</figcaption>
</figure>

---

## 💻 Optimisation and Results

Bayesian optimisation tuned the passive, skyhook and groundhook settings, so each one was compared at its best. All three converged to the same answer: the coil switched off.

Final results:
- **Driver share of vertical losses:** 92%  
- **Damper controllable force:** about 25 N, just 2% of the 1260 N landing load  
- **Reduction in airborne time:** less than 1%  
- **Extra mechanical losses with damping:** 2.7–4.3 J per 100 m  
- **Extra coil energy:** 33.1–89.9 J per 100 m  
- **Car efficiency:** from 785 km/kWh down to about 650–730 km/kWh

<figure class="wide">
  <img src="/assets/images/projects/mr-damper/liftoff-comparison.png" alt="Tyre force, wheel speed and coil current over the bump" loading="lazy">
  <figcaption>Tyre force, wheel speed and coil current over the 20 mm bump: the traces almost overlap, so neither controller changes lift-off.</figcaption>
</figure>

<figure class="wide">
  <img src="/assets/images/projects/mr-damper/tradeoff.png" alt="Mechanical cost against reduction in airborne time" loading="lazy">
  <figcaption>Extra mechanical cost against the airborne time saved, for every evaluated setting.</figcaption>
</figure>

The verdict: semi-active damping does not save energy on this vehicle. The frame is so stiff that it, not the damper, controls how the body and wheel move, so a regenerative damper would need to recover over half of the energy it dissipates just to break even.

<figure class="wide">
  <img src="/assets/images/projects/mr-damper/net-verdict.png" alt="Net energy cost over 100 m for each damper setting" loading="lazy">
  <figcaption>Net energy cost over 100 m: coil off against passive, skyhook and groundhook damping at full authority.</figcaption>
</figure>

---

## 📘 Technical Highlights

📄 **[View Full Report (PDF)](/assets/documents/ME32028_Routier_Elliot_Report.pdf){:target="_blank"}**

---

## 💬 Final Thoughts

This project showed me that a well-built model is just as valuable when it rules an idea out. Building the damper as a true multiphysics network, verifying the energy balance before trusting any result, and letting the optimiser rather than intuition choose the settings gave me a clear, defensible answer, even though it wasn't the one I expected. It sharpened my MATLAB, Simulink and Simscape skills, and taught me to present a negative result with confidence.
