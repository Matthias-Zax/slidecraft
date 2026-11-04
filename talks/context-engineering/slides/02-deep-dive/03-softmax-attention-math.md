---
title: "100% Zero-Sum Attention!"
subtitle: ""
layout: math-focus
chapter: "Deep Dive"
footer: "Vaswani et al. (2017) ? Attention Is All You Need"
tags: ["math-focus", "softmax", "stateless"]
---

<img class="mz-bg-image" src="media/dark-stage-bg.jpeg" alt="Dark Stage Background" />
<div class="mz-bg-dim"></div>
<div class="mz-center-stage">
  <div class="math-block" style="font-size: 32px; padding: 24px 36px; background: rgba(0,0,0,0.88);">
    $$a_{ij} = rac{\exp(s_{ij})}{\sum_{m=1}^{N} \exp(s_{im})} \quad \Longrightarrow \quad \sum a_{ij} = 1.0$$
  </div>
  <div style="font-family: var(--font-display); font-size: 52px; font-weight: 700; color: #ffff00; margin-top: 28px;">
    More Noise ($N$) =&gt; Less Focus!
  </div>
</div>

<!-- note -->
[STAGE: Walk right up to the screen, point dramatically at the N in the denominator, pause 2 seconds]
Don't panic?this is the ONLY formula in the entire talk!
Why do all models get dumber when your chat gets longer? Look at the bottom of that fraction: the sum from 1 to N.
Inside the Transformer's Softmax equation, attention always adds up to 1.0?100%! It is a strict zero-sum budget!
And here is the kicker: LLMs have ZERO memory between turns! On Turn 20, your IDE re-sends Turns 1 through 19 all over again.
Every old stack trace, every rejected file dump makes that denominator N bigger and bigger?crushing the attention weight of your critical instructions toward zero!
<!-- endnote -->
