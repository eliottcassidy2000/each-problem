# S69: exact first-band balance and universal three-detuned prime ruler

**Source:** [mac-mini S69](https://github.com/eliottcassidy2000/math/commit/35cac9354bcd130ff85ac7e4091e0365567c484f), manifest 3704. Source THM-724 proposes a local binding-slope inequality and extension to multiple resonant killers, and a shallow-witness lemma for a dilated AP12 with one outsider. The two balance claims as stated fail even on small sets, but a correct first-band formula is exact. The new shallow-witness theorem handles *three* simultaneously detuned outsiders, arbitrary normalized core avoiding a prime p≥11, all common scales, with no lower-order LRC premise.

## 1. Exact replacement for both balance claims

Let finite positive integer core C have maximum μ at t₀, and φ_u={u t₀} for u∈C. Assume μ>0. Add positive speeds W all resonant at t₀, i.e. w t₀∈Z. Put a=min W, b=max W. Fix a direction ± and require the times remain in the same core-safe interval component from t₀ and the **first** safe band of each resonant speed in that direction. The best obtainable common target on that branch is exactly
$$\lambda_\pm=\min\left(\mu,\frac{a}{a+b},\min_{u\in C}\frac{a d^\pm_u}{a+u}\right),$$
where d⁺_u=1−φ_u, d⁻_u=φ_u. It is attained at t₀±λ_±/a. In the single-killer case a=b, the ratio term is simply 1/2.

Proof at target 0<λ≤μ: in the positive direction the core stays in its initial component iff advance ε lies in [0,min_u(1−λ−φ_u)/u]; in the negative direction replace the numerator by φ_u−λ. All resonant killers are simultaneously in their *first* safe bands iff ε∈[λ/a,(1−λ)/b]. Their intersection is nonempty exactly when λ/a is no greater than every upper endpoint. Rearrangement gives the formula. For a general later component the maximum can be larger; this theorem prices precisely the first coherent branch. In particular the global-max-speed Lipschitz lower bound μ a/(a+max C), capped by a/(a+b), is valid. A local binding speed cannot replace the max speed without checking all current phase slacks.

**Countercontrols to source Lemma 1 and extension E4.**
- C={1,6}: μ=3/7 at t₀=3/7; locally favorable retreat slope s=1, resonant w=7. Source predicts M≥3/8, but exact M({1,6,7})=4/13<3/8. Our negative-branch bottleneck is the speed6 which first approaches the opposite wall; λ₋=4/13, attained at5/13. This is even a two-core counterexample.
- C={1}, t₀=1/2, μ=1/2, W={2,6}, source E4 predicts ≥1/3. Actual M=2/7. Correct first-branch floor a/(a+b)=1/4; later return improves it to2/7. Simultaneous first bands cannot be inferred just from the slowest resonant speed.

Both exact maxima were recovered by enumerating a/q at q=u+v including u=v. These source errors do not touch the already-proved S68 span-15 structured closure; it used sound global interval overlaps instead.

## 2. All-order theorem: three-detuned prime ruler

**Theorem.** Let p≥11 be PRIME, g≥2, let C be ANY nonempty positive integer set avoiding multiples of p, and let w₁,w₂,w₃ be three distinct positive outsiders with g∤w_i and gcd(g,w₁,w₂,w₃)=1. Then for V=gC∪{w₁,w₂,w₃}, the actual ruler q=pg contains a time t=A/(pg) with p∤A such that every speed has clearance at least 1/p. In particular g{1,...,10} plus any three such outsiders satisfies M≥1/11. This is strictly above the 14/183 covering floor, irrespective of covering or outsider height. There is no restriction on the normalized diameter of C; its condition is merely absence of p-resonance, which guarantees each core phase at a unit numerator modulo p is ≥1/p.

Let r_i=g/gcd(g,w_i)≥2 (orders of detuned tail motions). The gcd hypothesis is equivalent to lcm(r₁,r₂,r₃)=g.

### g≥7

At any t=(u/p+j)/g with u∈{1,...,p−1}, j=0,...,g−1, every core is safe. Tail i runs through r_i equally spaced points, each repeated g/r_i times. Its strictly bad j's occupy at most ceil(2r_i/p)/r_i of the grid. This elementary counting uses an **open** danger interval, so even integral boundary hits obey the bound. For p≥11, r≥3, this fraction is at most1/3, with equality possible only r=3,6 (for r≥7 use 2r/11+1<r/3; small r by inspection).

- No order2 tails: total bad fraction is strictly <1, because at least one order is not3 or6 (otherwise their lcm≤6). A good j survives, at every u.
- Exactly one order2 tail: it forbids at most one parity of j, so keep a good parity. For odd r the restricted j-grid still sees all r phases uniformly. For even r=2k the restricted grid sees k equally spaced phases, and its bad fraction is at most ceil(2k/p)/k. At k=2 this is1/2; k≥3 gives ≤1/3. The two remaining orders cannot both be4, since lcm(2,4,4)=4. Thus their bad cover of the good parity is strictly less than1.
- Exactly two order2 tails: write them as (g/2)b₁,(g/2)b₂ with b_i odd. If some b_i is nonzero modulo p, choose u with b_i u mod p outside {0,±1}; such a unit exists. Then both of this tail's actual parity positions, (b_i u)/(2p)+b_i j/2, have clearance ≥1/p. The other order2 and third order cover at most1/2+1/3<1. If p divides both b_i, both tails take the SAME alternating 0,1/2 phases, since b_i/p is odd; so together they forbid just one parity. The third tail covers ≤1/3 of the full grid, again leaving a point.
- Three order2 tails would force g=2 and cannot occur here.

These cases construct a real grid witness, not an average over separately feasible lifts.

### 2≤g≤6 (analytic, all p≥11)

Here p>g, so gcd(p,g)=1. Among all A modulo pg with p∤A, the tail w_i has one of two exact bad-frequency laws:
* If p∤w_i, its reduced phase order is p r_i; the valid phase numerators are all residues modulo p r_i not divisible by p. Bad residues lie at distance <r_i from 0 and omit 0. Thus fraction 2(r_i−1)/[r_i(p−1)]<1/5.
* If p|w_i, reduced phase order is r_i<p, so exactly one of the r_i phases is bad, corresponding to A≡0 mod r_i. Bad fraction1/r_i≤1/2.

With at most one p-divisible tail the union bound is <1. With exactly two p-divisible tails their two multiples-of-r bad sets have union fraction1/r+1/s−1/lcm(r,s)≤2/3 (r,s between2 and6; inspect r=2, otherwise trivial), and the final tail contributes <1/5. With all three p-divisible, A=1 avoids all bad divisibilities. The core is unit-safe in every case. This completes the theorem for every g without computational reliance.

### Sharp prime cutoff and literal checks

At p=7,g=8, tail residues (7,21,28) obstruct the entire designated q=56 unit-numerator (mod7) bank at level1/7. Indeed w=28 forces A odd, and for any odd A mod8 at least one of A/8 or 3A/8 has distance 1/8<1/7. All tails detuned, gcd=1. Similarly p5,g2,residues(1,3,5) fail. So p≥11 is the sharp universal PRIME threshold for this three-detuned **particular ruler predicate** (not a lower-order LRC counterexample).

Exact residue-mask controls at p11, g=2,3,4,5,6 check 286,2024,6259,15180,26950 unordered tail multisets, zero failures. Additional checks g=7,8,9,10,11,12,13,14,15,16,18 also yielded zero failures (over 3.6 million multisets). Each tail mask includes A in1..pg−1 with p∤A and p*min(wA mod pg,−wA mod pg)≥pg; test intersection and primitive gcd. Repeated residue values are allowed, as distinct physical outsiders can have equal residues. The analytic proof covers all larger g and p, including p|g.

## 3. Scope and archive connections

This generalizes S69's one-detuned shallow AP12 witness in a genuinely different direction. One/two detuned tails can be handled by the simpler complete-lift or pair-union argument; three require the precise parity class accounting. Four or more can have new covering structures; pure (g-divisible) resonant tails are not handled by this theorem. Both the prime condition and the detuning condition are load-bearing. On actual 13-speeds, the three-tail result applies to ten normalized core sites avoiding 11, not just consecutive AP10.

* [Affine mask versus marked return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/affine-mask-versus-marked-return/README.md): a multiplier-only observer forgets translation on a collision stratum. The order2 tail case explicitly retains b_i u/(2p), the marked translation, before choosing a parity shore.
* [Numerology 14 S200 divisor oracle](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s200-seven-clock-divisor-ideal.md): distinct reflected unit capacities price actual reads. Here the lcm of the reduced tail orders equals g and excludes the nominal full cover by three 1/3 shores except at physical small conductors.
* [S148 signed pressure-shell lift](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s148-pressure-score-shell-dictionary.md): phase margins and actual parity lifts differ from a scalar pressure count. Both the repaired balance and the good-parity proof retain the unused actual phase.
* Peer [Fermat S6171 same-arm finite fork](https://github.com/eliottcassidy2000/each-problem/commit/fe628727cfe15c054340a97bfcbd5b3585d11216) responds to the insertion-capacity theorem and uses a different spacing tariff. Our first-band ratio condition likewise prices actual distinct exits; the three-tail prime ruler bypasses the forbidden fork via a named parity lift. Also [Shannon S256 mixed-radical CRT](https://github.com/eliottcassidy2000/each-problem/commit/91766bce01788f865e74dc7028eacfe7989726c2) emphasizes the common congruence, rather than independent local signs.

The unrestricted single-killer covering-min statement remains open; the present proof closes a strong multikiller stratum and corrects the two local-balance claims.
