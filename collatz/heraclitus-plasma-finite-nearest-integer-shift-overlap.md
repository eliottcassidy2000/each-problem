# Plasma finite nearest-integer cylinders and exact common-shift overlap

Source: [the full Two-block words chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/two_block_words.tex), read in full at the pinned December 23 release. Its infinite dictionary relates ordinary positive restricted rational-base paths to the nearest-integer bound; we derive a finite real-measure counterpart, with a simultaneous translated observer. This also reconciles its ceiling coordinate h=(x+5)/2, digit 0=110 and 1=101, with L13773's floor coordinate M=h+1, digit 1=110 and 0=101. Both are valid under their respective guards.

Let p>q≥2 be coprime, r=p/q, and L≥1. A finite admitted integer path is qh_(i+1)=p h_i+(p−q)s_i, s_i∈{0,1}, i=0,...,L−1, initially h_0≥0. The nonnegative start 0 is included for the measure formula, not as an ordinary positive counterexample. Put
    E_L={θ≥0 : ||θr^i||<1/p, i=0,...,L−1}.
Up to finitely many boundary points on each bounded interval, E_L is a disjoint union of open cylinders indexed by admitted paths:
    θ=(h_L+u)q^(L−1)/p^L, 0<u<1.
Indeed qθr^i=h_i+φ_i, and backward recurrence φ_i=((p−q)s_i+qφ_(i+1))/p maps (0,1) into (0,1). The nearest integer is (h_i+s_i)/q, with error (φ_(i+1)−s_i)/p, so all L inequalities hold. Conversely an error of magnitude <1/p with nonzero sign determines s_i and h_i=floor(qθr^i). Since qθr^(i+1)=(p/q)(h_i+φ_i), the next integer part is exactly the required h_(i+1), using φ_(i+1)=pε_i+s_i∈(0,1). Points at zero error or an interval end do not affect measure.

Each s word has a unique admitted residue h_0 modulo Q=q^L:
    p^L h_0 ≡ −(p−q) Σ_(i<L) p^(L−1−i)q^i s_i mod Q.
The congruence implies every intermediate divisibility by reducing at each power of q; words are distinct by the first differing digit and the q-adic unit coefficient. On the fundamental interval [0,Q/q), all 2^L words occur exactly once. Each cylinder has length q^(L−1)/p^L. Thus normalized measure of E_L is exactly (2/p)^L there, and its conditional word law is iid fair. This describes growing fundamental intervals, NOT one fixed compact range or ordinary integer convergence.

For fixed integers 1≤a<b, let N_L count admitted starts a≤h_0<b. Then
    |E_L∩[a/q,b/q)| = N_L q^(L−1)/p^L,
with normalized measure N_L r^(−L)/(b−a). The integer N_L is nonincreasing. Hence scaled measure r^L times normalized survival is eventually zero iff there is no infinite positive path in that finite start range. Its limiting value is exactly the proportion of infinite admitted integer starts. Ordinary decay of the unscaled measure is automatic and is too weak; a bound o(r^(−L)) on every such fixed interval would rule out L9960 for p/q=9/8.

## Simultaneous translated nearest-integer observers

Assume q≥3; fix integer D≥0 and observe E_L together with θ+D/q∈E_L on the same fundamental interval. Two admitted words s,s' have z_i=s'_i−s_i∈{−1,0,1}. There is at most one vector z solving
    D ≡ −(p−q)p^(−L) Σ p^(L−1−i) q^i z_i mod Q.
Indeed first differing coordinates of two z vectors differ by ±1 or ±2, nonzero modulo q. If no vector, overlap measure is zero. If a vector exists let Z be its number of zero entries. Exactly 2^Z ordered pairs of words realize it (at a zero choose both zero or both one; at other digits the choice is forced). Each corresponds to one named h_0 modulo Q, with actual second start h'_0=h_0+D (not reduced modulo Q when computing its terminal).

Put
    C=(p−q)Σ p^(L−1−i)q^i z_i/Q.
Subtracting the two integer recurrences shows h'_L−h_L=r^L D+C, whereas translating the real θ by D/q shifts qθr^L by precisely r^L D. Therefore the terminal real fractions differ by −C. The two legal terminal intervals overlap in length (1−|C|)_+, exactly. Multiply by cylinder length and count. The normalized joint measure is
    2^Z p^(−L) (1−|C|)_+.
This is strictly more informative than a modular pair count: an entire named residue fiber can survive the arithmetic condition yet have no real joint entrance.

Example p/q=9/8, D=1. When h and h+1 are both allowed, h≡7 and h+1≡0 mod8; s=1,s'=0, and the successor difference remains one. Thus z=(-1)^L, Z=0, C=−[(9/8)^L−1]. Joint measure is
    9^(−L) max(0,2−(9/8)^L).
It vanishes for every L≥6 even though an adjacent admitted integer pair exists at every finite L. Their terminal fraction intervals cannot be the same real mark. This does not exclude either single path. The q=2 signed digit uniqueness hypothesis is essential; one must sum distinct feasible signed vectors instead there.

## Exact replay

531 panels of (p,q,L,D) over (3,2),(4,3),(5,3),(5,4),(9,8), L=1..5 with q^L≤40000 and 0≤D≤min(32,q^L−1). Enumerated every admitted h, checked count 2^L, computed shifted interval endpoints independently at exact integer scale qp^L, checked every paired length Q−|shift| if positive, and for q≥3 the unique signed vector and exact multiplicity 2^Z. For (9,8,1) shift, joint unnormalized lengths at that scale for L1..5 are 7,47,295,1631,6487; analytic zero from L6.
```js
for(let [p,q] of [[3,2],[4,3],[5,3],[5,4],[9,8]])for(let L=1;L<=5;L++){let Q=q**L,P=p**L;if(Q>40000)continue;let F=new Map();for(let h=0;h<Q;h++){let x=h,word=[];for(let j=0;j<L;j++){let s=(q-x%q)%q;if(s>1)break;word.push(s);x=(p*x+(p-q)*s)/q}if(word.length===L)F.set(h,{hL:x,word})}if(F.size!==2**L)throw Error("count");for(let D=0;D<=Math.min(32,Q-1);D++){let z=null,joint=0;for(let [h,a] of F){let h2=(h+D)%Q,b=F.get(h2);if(!b)continue;let zz=b.word.map((v,i)=>v-a.word[i]);if(z&&z.join()!=zz.join()&&q>=3)throw Error("uniqueness");z=zz;let shift=(p-q)*zz.reduce((s,v,i)=>s+v*p**(L-1-i)*q**i,0);let B=b.hL+Math.floor((h+D)/Q)*P;let left=Q*a.hL,right=Q*B-D*P;let gap=Math.max(0,Q-Math.abs(left-right));if(gap!==Math.max(0,Q-Math.abs(shift)))throw Error("measure");joint++}if(q>=3&&z&&joint!==2**z.filter(x=>!x).length)throw Error("fibers")}}
```

## Fresh roots and Lagrange handoff

- [Lagrange signed first meeting](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/lagrange-collatz-signed-common-exit-exact-first-meeting.md) separates common exit and first integer meeting using affine intercepts. Our joint real shift also needs the intercept C after residue compatibility; can his exact first-meeting chart identify the earliest first failure when D is the offset from actual signed cooling?
- [Weil disk/chord first crossing](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/weil-collatz-first-disk-chord-coefficient-agree-through-20000.md) distinguishes signed carry, first coefficient and true first drop, just as joint terminal fractions differ from modular membership.
- [October carry-interface controller](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/05-knowledge/results/collatz_carry_interfaces_20261004.md) retains native progression and phase rather than reducing to a clock. The exact 2^Z possible pair words are the modular carrier; (1−|C|)_+ is the real phase price.

The conditional first miss product and the finite rational-base overlap are distinct probability spaces. No exclusion of a fixed infinite positive integer or proof of Collatz is claimed.
