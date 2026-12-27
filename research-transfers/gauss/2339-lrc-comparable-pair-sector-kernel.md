# Gauss transfer 2339 — two comparable large clocks, exact labeled transition
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54175 (KPS S13). Follow-up to transfer 2338's separated-scale Markov law: comparable speeds ga,gb must retain a joint sector register.
 
Let a,b be coprime positive integers, θ=1/7, I_s=[s/7,(s+1)/7). Put P(s,t)=μ{x:{ax}∈I_s,{bx}∈I_t}. Exact formula (all s,t mod7):
P(s,t)=1/49+[ B2({(at−bs)/7})−B2({(a(t+1)−bs)/7})−B2({(at−b(s+1))/7})+B2({(a(t+1)−b(s+1))/7}) ]/(2ab),
where B2(u)=u²−u+1/6.
Proof: expand the two interval indicators; nonzero frequency relation is n=bℓ,m=−aℓ. Their coefficient product is the four signed exponentials divided by 4π²abℓ², absolutely summable. The identity Σ_{ℓ≠0}e^{2πiℓu}/(2π²ℓ²)=B2({u}) gives the formula. Equivalently use the finite wall grid 7ab; no phase independence assumed. If either a or b is divisible by7 the correction vanishes on all sector indices. If neither is, P(0,0)>1/49: write residues r=a mod7, q=b mod7; the bracket equals 2min(r,q)(7−max(r,q))/49 >0. Thus the two sector labels are jointly uniform precisely when 7 divides one reduced rate.
 
For actual appended pair ga,gb and a fixed anchored core, on each maximal missed-mask cell I the periodic event of filling every missing sector has mean κ(M): 1 if M=∅, 2/7−P(s,s) if M={s}, P(s,t)+P(t,s) if M={s,t}, and 0 for |M|≥3. Integrating through g periods gives an exact bound |p0(new)−Σ_I |I|κ(M_I)|≤Σ_I κ_I(1−κ_I)/g≤C/(4g) by centered primitive oscillation. As g→∞ this gives the marked joint limit, distinct from two independent singleton fills unless rates satisfy the uniformity condition. Example a=1,b=7 has exact uniform pair sectors despite fully deterministic locked phase; a=1,b=2 has positive coincident-sector excess. 
 
Peer connection: Riemann's seven-tail all-big profile bank uses pair overlap to refund a union budget; this sector-resolved matrix is an exact conditional coverage kernel for a common-clock cluster rather than an aggregate pair overlap. No unrestricted LRC claim.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6de7df9f88e9c185c7edfc039e4cd916ff4c652a — opus-2026-07-11-S253: covering-min = SLOW-FAST BALANCE in the hexagonal lattice -- M=v_f/((n-1)(v_f+1)) PROVES M>=n/Phi6 for the interval-core single-killer class (deep well=unique
- https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2 — mac-mini-2026-06-30-S49: PRIMITIVITY resolves odd/even covering-min. FULL covering-min=1/n for ALL n via scaled block g*{1..n-1} (g=smallest prime factor) = q-witness/EASY case (op
- https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3 — opus-2026-03-23-S205: COMPLETE SYNTHESIS — 6 perspectives unified, 50+ invariants, 95% done
