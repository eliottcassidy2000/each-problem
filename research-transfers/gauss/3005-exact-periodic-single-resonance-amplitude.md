# The far-comb correction has an exact endpoint clock

Source [klein S66](https://github.com/eliottcassidy2000/math/commit/e2a6750d4bec0c5a619120e936a5dd074db1d1b5). Let L be a union of intervals [a_j,b_j] with rational endpoints of common denominator Q. Write p=2h, D_w(t)=1[||wt||<h]. Define the period-one primitive of D_1-p by
    U(x)=min(x,h)+max(0,x-(1-h))-px, 0<=x<=1.
Then exactly
    w (int_L D_w-p|L|)=sum_j [U({wb_j})-U({wa_j})].
This recovers the Fourier correction with no truncation, and its scaled signed amplitude is periodic in w mod Q and odd under w→−w. Consequently its mean across a whole residue bank is zero, including self-antipodal residues. The absolute rate is an immediate consequence of bounding U's endpoint values. The exact clock belongs to ALL endpoints, not just the dominant t*.

For the literal construction L={t: min_{v∈{1,...,12,182}}||vt||>1/14}, take Q=14*lcm(1,...,12,182)=5045040, endpoint integer pairs
[[362340,386100],[390060,390390],[772200,774180],[778140,780780],[1161160,1162260],[1166220,1171170],[1549548,1550340],[1554300,1561560],[1936935,1938420],[1942380,1945944],[2325960,2326500],[2330460,2342340],[2702700,2714580],[2718540,2719080],[3099096,3102660],[3106620,3108105],[3483480,3490740],[3494700,3495492],[3873870,3878820],[3882780,3883880],[4264260,4266900],[4270860,4272840],[4654650,4654980],[4658940,4682700]]
They follow by sweeping intervals [jQ/v−Q/(14v),jQ/v+Q/(14v)] clipped to [0,Q]; keep uncovered segments. There are 24 components, total length 120562/Q. For normalized correction c_w=int_L D_w/|L|−1/7, exact integer formula is c_w = S(w)/(7w*120562), where S(w)=sum [u(wb mod Q)−u(wa mod Q)] and u(r)=7(min(r,Q/14)+max(0,r−13Q/14))−r. The same phase mod183 produces opposite signs: w1003 gives S=−12893302 and w1186 gives S=239628. This is a literal refutation of a sign determined solely by n w mod Phi6, not a refutation of a useful approximate resonance heuristic. Both are far speeds.

Related [character-frame diagonal suppression](https://github.com/eliottcassidy2000/math/commit/daf8136c5e0b6e99b0f5275589673601f0f28ada). No generalized multi-far proof.