# Shifted-clock lift lemma and a shared-apex improvement: core AP plus strangers

Archive [claudebox June 11 S7 session letter](https://github.com/eliottcassidy2000/math/commit/6f27b0cd960e861fb3ddcf8acd8a6f01bd63791c), [actual THM-492 source packet](https://github.com/eliottcassidy2000/math/commit/2d88f0bc55cb48d256d7a42f230986526e69ecfe). The archived theorem for one stranger S(r)=7{1,...,12}∪{r}, 7∤r, used a finite 936-instance census followed by a large-r dominance bound. We prove a stronger exact all-r result and expand it to five simultaneous outsiders, without dominance or a height cutoff. This is a scoped family theorem, not C′(14) or unrestricted Lonely Runner.

## General lift lemma

Let U be any finite set of positive speeds all divisible by d≥2. Suppose at t0 its clearance is at least δ, 0<δ<1/2. For j=0,...,d−1, consider t_j=t0+j/d mod1. All core phases are unchanged, so every lift retains the same core clearance.

For an outsider v, put g=gcd(v,d), L=d/g. The v phases across the d lifts consist of L equally spaced circle points, each repeated g times. A closed bad arc ||vt_j||≤δ has length 2δ and hence contains at most min(L,floor(2δL)+1) of the grid points. Thus the outsider blocks at most
  g min(L,floor(2δL)+1)
lift indices. This closed-arc formula treats equality correctly.

If the sum of these integer upper bounds over the outsiders is <d, there is a lift at which all outsiders have strict clearance >δ, while the core retains ≥δ. If δ is the exact maximum clearance of the core, the full set then has exactly the same maximum (core supplies the upper bound). This is a resource theorem about a literal finite lift fiber—not a statistical independence assertion.

In the archive's family d=7 and U=7{1,...,12}, take t0=1/91. The core clearance equals 1/13 by the sharp dense-AP pigeonhole bound. A single 7-coprime outsider has seven equally spaced phases, one at distance at least 3/7 from integers (nearest point of the grid to half a turn is within 1/14). Therefore for EVERY positive r with 7∤r,
  M(U∪{r})=1/13.
This settles the stated infinite family without any finite check, and improves from merely >1/14 to exact optimum. For the same core the straightforward union estimate already supports three arbitrary distinct 7-coprime outsiders (each blocks at most two of seven lifts).

## Stronger shared-apex theorem

For any integer d≥3 let
  U=d{1,2,...,2d−2}, q=d(2d−1), δ=1/(2d−1).
Add at most d−2 arbitrary distinct positive outsiders r_i, each coprime to d. Then the enlarged set has M=δ exactly.

Proof. The core AP has maximum δ: at t0=1/q all core distances ≥δ with equality, and the usual pigeonhole argument on 2d−1 successive points gives the upper bound after scaling by d. Its d lifts are
  t_j=(1+(2d−1)j)/q, j=0,...,d−1.
For r coprime to d, the d residues r(1+(2d−1)j) mod q are distinct, with common residue modulo C=2d−1. The closed bad window of signed residues is [-d,d]. It has width 2d, so at most two of these separated residues fit. If there are two, their difference in the signed window must be exactly C, with no wrap ambiguity since q>2d. The only possibilities are (-d,d−1) and (-d+1,d). One therefore equals ±d and is divisible by d. Because gcd(r,d)=1, d divides 1+Cj, i.e. j=1. Thus EVERY outsider's bad set has at most one index outside the SAME special lift j=1. This is true also for singleton or empty bad sets. For m outsiders the union size is at most m+1, not 2m. If m≤d−2, at least one of the d lifts survives; the core gives equality of the full optimum. QED.

For d7 this proves exact M=1/13 for the archive's core plus as many as FIVE distinct 7-coprime outsiders, arbitrary positive sizes. The special tick is j=1, t=2/13. The common two-hit mark is not an independent pair obstruction; it is the same physical lift. At m=d−1 the bound can reach d, so this proof does not decide whether another base clock or continuous time rescues that next case. Outsiders divisible by d are not included in this theorem (the general lift lemma handles some such banks, but this sharp specialization needs coprimality).

## Exact replay

For d=7,q=91 all 78 residues r mod91 coprime to 7, evaluate the seven lift phases: 546 integer tests. There are exactly 13 distinct bad masks: seven singletons and six two-element masks {1,j}, j≠1. All 2,197 ordered triple-mask combinations fail to cover all lifts; the shared-apex proof handles up to five. Independently enumerate every d=3..100 and every r in [1,d(2d−1)−1] coprime d: 403,122 residue banks; all obey size≤2 and every one of the 6,084 double hits contains j=1. This finite replay is auxiliary to the all-order argument. Independent reviewer verified both lift statements and the shared-apex proof.

Three archive connections: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [the exact finite independence locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md). The common marked lift gives the actual higher-order saving, in contrast to adding separate pair budgets. This exact sufficient condition does not establish the conjectured finite closure of arbitrary 13-runner configurations.

Transfer receipt pass2181 index1917/raw1918, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/a2cb245509d22e97f7f468adce587e2086c84c02. Atlas deferred.
