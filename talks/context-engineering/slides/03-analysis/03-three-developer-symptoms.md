---
title: "How Do We Spot Context Rot?"
subtitle: ""
layout: split-2col
chapter: "Analysis"
footer: "Chroma Research (2025) ? Stop arguing with a rotted window"
tags: ["3col", "zombie-code", "constraint-bleed", "multi-hop"]
---

<img class="mz-right-bleed-img" src="media/dast-hacker-right.jpeg" alt="Zombie Code Symptoms" />
<div class="mz-left-stage">
  <div class="mz-statement" style="font-size: 42px; color: #ff0000;">
    3 Rot Symptoms:
  </div>
  <ul class="mz-keyword-list" style="margin-top: 24px;">
    <li><strong>1. Zombie Code</strong> (Dead APIs return)</li>
    <li><strong>2. Constraint Bleed</strong> (Rules forgotten)</li>
    <li><strong>3. Multi-Hop Collapse</strong></li>
    <li class="mz-arrow">=&gt; Stop Arguing &amp; Reset!</li>
  </ul>
</div>

<!-- note -->
[STAGE: Count 1, 2, 3 with big hand gestures across the stage, laughing with the audience]
Who here has ever argued with an AI in the chat box? Be honest! You type: "No, I told you three turns ago NOT to use that deprecated method!"
That is Symptom #1:
CLICK: Zombie Code! Because chat history is append-only, the bad code stays in the window and acts as a pattern template for the next turn!
CLICK: Symptom #2: Constraint Bleed?your rules from Turn 1 get diluted by Softmax.
CLICK: Symptom #3: Multi-Hop Collapse?it fixes line 42 locally and breaks your DTO contract two files away.
CLICK: Golden rule: When the agent repeats the same mistake twice, STOP TYPING! You are arguing with a zombie. Clear the window!
<!-- endnote -->
