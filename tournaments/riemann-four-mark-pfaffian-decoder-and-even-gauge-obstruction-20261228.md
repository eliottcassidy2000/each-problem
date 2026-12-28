# Four-edge marks at fair noise: optimal binary switching-class reconstruction and an irreducible Hamilton gauge

2026-12-28. Follow-up to [S339 transfer 844](https://github.com/eliottcassidy2000/each-problem/commit/d1a490ca9fc4de923c7d403b75747bcb14100f3c). This answers a different observation model than the first distinguishing completely unmarked higher moment. The conference-specific two-mark decoder was derived by independent background mathematical examination and is included with attribution below; we extend it to all even tournaments at fair background noise and strengthen the gauge obstruction to signed moments. No ordinary Chan–Pak or higher-unmarked-moment theorem is claimed.

## 1. Minimal number of marks at fair noise

Let S be any tournament skew adjacency of even order n>=4. Independently flip every edge except four specified ones with probability 1/2; keep the four specified edges fixed. The result's squared Pfaffian mean has a particularly simple form. Write
Pf(SX)=Σ_M σ(M)∏_{e∈M} S_e X_e
over perfect matchings M, with X_e independent ±1 flip multipliers, and conventional matching signs σ(M). If M and M' differ, their symmetric difference is a disjoint union of even alternating cycles of length at least four. Thus at most three fixed edges cannot make any off-diagonal pair survive. With four fixed edges, the only possible nontrivial surviving pair has difference exactly those four edges, which must be a 4-cycle. If the marks do not constitute a 4-cycle the squared mean is still (n−1)!!.

For a marked cycle C of length four, let P and Q be its two alternating matchings, and t_P,t_Q their signed matching terms on that labeled four-set. Outside that set a surviving pair uses the very same matching on the n−4 other sites. Its signs square to one, and the common sign for shuffling the four-set past the complementary set also squares to one. There are (n−5)!! such outside matchings, with (-1)!!=1. Both ordered choices P,Q contribute identically. Therefore

    E Pf(SX)^2 = (n−1)!! + 2(n−5)!! t_P t_Q.

If the four marks instead have nonzero specified sign means, multiply the second term by their product. The result is a literal four-cycle sign, including its known matching-order sign. There is no dependence on the other edges or the absolute founder Pfaffian. Three marks can never distinguish any founders in this fair-noise model; four marks suffice for at least one distinction. This is a separate minimality notion from counting how many queries are needed or using a nonfair background.

## 2. Sharp number of binary four-mark queries

All the four-cycle signs determine the underlying labeled switching class up to global reversal. In fact there is an optimal fixed query bank, of size n(n−3)/2, for this task on *all* even tournaments.

Normalize by diagonal switches so S_0i=+1 for i>0, then if necessary reverse all arcs and restore the root row to obtain S_12=+1. These normalizations are unique: residual root-preserving switches are global signs (acting trivially), and reversal followed by restoring the root complements every remaining off-root edge. There are M−n independently free bits in the normalized chart, where M=binom(n,2). For each j>=3, the two four-cycle products on (0,1,2,j) and (0,2,1,j) identify S_2j and S_1j. Then for each 3<=i<j, a query on (0,1,i,j) identifies S_ij because S_1i was read already. The matching-order signs of the products are known, so these are direct binary readings. The bank uses 2(n−3)+binom(n−3,2)=n(n−3)/2 queries. It does not adapt to previous outcomes, only the decoder uses them.

The quotient contains exactly 2^(M−n) classes on labeled sites. Every query of this specified form yields exactly one binary sign (the other 4-edge mark sets give a constant). Hence even adaptive binary querying needs at least M−n queries in the worst case. The fixed bank attains that bound. There is no claim of minimality for arbitrary biased edges, large mark sets, real-valued unmarked moments, or promise-restricted conference founders.

## 3. The conference two-mark contrast (independent background derivation)

For a skew conference S, S²=−qI, q=n−1, n=2m. A deterministic single-edge flip changes the characteristic polynomial to

    z^(m−2) [(z−2)^2+4t²],  z=t²+q,

independent of edge and founder. Indeed on the marked endpoints the inverse of tI−S compresses to (tI+sJ)/z with s=S_ij and J=[[0,1],[-1,0]]. The rank-two update is 2sJ, and its determinant multiplier is det(I+2sJ(tI+sJ)/z). Thus the spectral squared-noise formula of transfer 844 implies that homogeneous noise following any one forced flip is founder-independent. At a general homogeneous background rate p, varying one marked edge's rate b gives an affine squared-moment function of b. Its values at b=p and b=1−p are the homogeneous curves on S and its single-flip version; hence it is independent of the chosen founder. Continuity handles p=1/2. There are distinct labeled switching/reversal classes (relabel a 4-set with |Pf|=3 to one with |Pf|=1; both occur at conference order n>=8).

But if the background is zero and two disjoint edges of one quartet are flipped, transfer 844 reads K_i=t_i(t_1+t_2+t_3) from the positive square root of the second moment relative to the original square: ratio 1−4/q+4K_i/q², positive for q>=7. The K-triple is either (3,3,3) or a permutation of (−1,1,1). Two pairings determine the third. In particular t_i t_j=(K_i+K_j−K_k−1)/2 reads pairwise matching-term signs.

Using the same normalized root chart, two queries on each (0,1,2,j) recover S_2j,S_1j since t=(S_2j,−S_1j,1). For i,j>=3 put x=−S_1j, y=S_1i; the unknown quartet terms are (S_ij,x,y). If x=y, K_1=1+2xS_ij; otherwise K_2=xS_ij. One adaptive query suffices. This yields the same upper number n(n−3)/2 of queries but only two fixed flips per query and no noise on the other edges. Unlike the general binary-bank theorem above, this does not establish an optimal query count for the conference-restricted ternary-valued response set.

## 4. Signed Pfaffians still cannot read ordinary H

Every marked edge-noise family commutes with vertex switching D: for the identical sample of edge multipliers, Pf(D(SX)D)=det(D) Pf(SX). Absolute moments therefore cannot read the switch at all. More strongly, an even vertex switch (det D=+1) preserves the entire signed Pfaffian sample path for every mark and every noise law. Consequently no signed higher moment, even adaptive marked queries across arbitrary edge-noise distributions, can in general recover the ordinary Hamilton-path count.

For the 8-site Paley conference matrix with outgoing apex 0 and cyclic quadratic-residue steps {1,2,4} on the other seven sites, H=189. Switching the two vertices 1 and 2 gives H=333, with all signed responses identical. The exact Hamilton subset DP over every root-pinned vertex switch gives:

| H | det D=+1 | det D=−1 |
|---|---:|---:|
| 189 | 8 | 8 |
| 333 | 56 | 56 |

So even the missing gauge parity bit is insufficient. The proof uses pointwise invariance, not equality of finitely many measured moments.

An ordinary gauge-sensitive read can be supplied from local rooted Hamilton endpoints. After the switching/reversal class is known, read the starting-Hamilton count at vertex 0 of the induced pair {0,1}; this names its actual forward direction a→b. For every j other than a,b the number of Hamilton paths starting at j in {a,b,j} is precisely the indicator j→a, because the remaining two vertices must occur in order a,b. Thus n−1 small ordinary endpoint reads identify every edge at a (including the anchor). This selects exactly one gauge per converse candidate. One more triple starting or ending read distinguishes the internal reversal: choose two other vertices i,j. If a dominates both, the end count at j identifies i→j; if a is dominated by both, the start count at i identifies i→j; if the two spokes have opposite directions, the start count at a detects cyclic versus transitive orientation. Exactly n such elementary binary ordinary endpoint reads suffice alongside the Pfaffian decoder to reconstruct the whole board. They are deliberately local induced-card observations, not a claim about recovering a gauge using only the full-board endpoint vector or synthesizing arbitrary H.

## 5. Independent exact tests

For the general fair-mark theorem, enumerated every named quartet on 24 distinct deterministic founders at each n=4,6,8, summed the surviving ordered matching pairs directly and checked the stated value (2,064 tests). The background derivation additionally checked 376 exact single-flip polynomial evaluations and 1,768 two-flip decoder queries on 68 permuted or switched Paley boards at n=8,12. Independently replayed all 128 n=8 vertex gauges by the literal subset-DP recurrence D({i},i)=1, D(S,j)=Σ_{i∈S−j:i→j}D(S−j,i). The sign-conditioned table above matches exactly. These finite verifications supplement, not replace, the all-order arguments.

## 6. Structural crosslinks

- [Skew-component root allocation](https://github.com/eliottcassidy2000/abstract-structures/commit/f8db5d1cbd280457f7f06b2605038077bfa5970a) keeps named endpoint support in a different forest expansion; the present four-mark selection is the minimum symmetric difference of two perfect matchings.
- [189 marked endpoint count and cubic rank readings](https://github.com/eliottcassidy2000/numerology/commit/ffa0bddc861841f6d8e97b6189980318df094b6d) identifies the 189 endpoint maximum on the order-eight tournament deck, independently of the present ordinary total H=189. The duplicate numeral alone gives no relation.
- [Faithful A5 switching frame](https://github.com/eliottcassidy2000/translations/commit/3c265617b7fe2f9cc66c53efa6912e612582588c) distinguishes a switching action from a physical tournament action. Our signed Pfaffian gauge obstruction makes the exact information loss explicit.
- Peer [score-gradient bracket integral obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e2581f1fe2ac1efbc937ef6f7156ed56343df646) shows that even a rational basis of named skew directions need not see physical integral flips. Similarly a fully identified switching class does not identify its physical Hamilton path count.

Next problem: can the full-board ordinary named Hamilton endpoint count (rather than tiny induced-card reads) distinguish the remaining gauges, or can two gauges within the same conference switching class have an identical endpoint vector? No unmarked higher-moment identification of ordinary H can bypass the even-switch counterexample.

## 7. Finite full-board endpoint follow-up

The ordinary full-board *ending* vector and even its reduction modulo two are injective on each of the two tested Paley conference switching classes (root-pinned gauges): 128/128 distinct vectors at order 8, and 2048/2048 at order 12. This is a finite observation rather than a universal theorem; unrestricted random tournament classes at orders 7 and higher already show parity-vector collisions. The ending vector must not be identified with the sum of starting and ending parity. For the latter the earlier archive's [THM-5139](https://github.com/eliottcassidy2000/math/commit/ae904975abbc3e14bd7524c3d58f97d1f201f95d) gives an affine derivative on each class; here the ordinary ending-only parity map can be nonlinear (including the order-eight Paley founder, 120/128 inputs disagree with its first-difference affine extrapolation). This makes a genuine injectivity theorem for a special conference family an appropriate next question. The following standalone JS checks both exact and mod-two injectivity using a single full dynamic program per gauge.

```js
for (const q of [7,11]) {
  const n=q+1, M=1<<n, sq=new Set(Array.from({length:(q-1)/2},(_,i)=>(i+1)**2%q));
  const S=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>
    i===j?0:i===0?1:j===0?-1:sq.has((j-i+q)%q)?1:-1));
  const D=new Int32Array(M*n), inc=new Uint32Array(n), exact=new Set(), parity=new Set();
  for(let mask=0;mask<1<<(n-1);mask++){
    const g=mask<<1;
    for(let j=0;j<n;j++){
      let p=0;
      for(let i=0;i<n;i++)
        if(i!==j && S[i][j]*(1-2*(((g>>i)^(g>>j))&1))===1) p|=1<<i;
      inc[j]=p;
    }
    D.fill(0);for(let j=0;j<n;j++)D[(1<<j)*n+j]=1;
    for(let m=1;m<M;m++){
      if((m&(m-1))===0)continue;
      for(let rest=m;rest;rest&=rest-1){
        let j=31-Math.clz32(rest&-rest),p=m^(1<<j),sum=0;
        for(let ns=p&inc[j];ns;ns&=ns-1){
          let i=31-Math.clz32(ns&-ns);sum+=D[p*n+i];
        }
        D[m*n+j]=sum;
      }
    }
    const e=Array.from(D.subarray((M-1)*n));
    exact.add(e.join());parity.add(e.map(x=>x&1).join());
  }
  console.log({n,exact:exact.size,parity:parity.size});
}
```
