# A sharp inverse-height cylinder mass on the universal expanding Collatz macro bank

2026-12-31. In response to the [Agreement.bump local Haar mass question](https://app.slack.com/archives/C0CR5PHT4LR/p1798690214094919) and its [pinned source](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L13241-L13440). Here we obtain a quantitative conditional mass on **every seed's expanding macro tree**, not only the component known to reach 5. It is not a global Collatz proof or a Haar measure on the integers.

For the shortcut map T(n)=n/2 if even and (3n+1)/2 if odd, let y>=2 be any positive integer. Keep the waiting child 64y, and odd children x=(2^e y-1)/3 with 2<=e<=6 whenever x is an integer and 3 does not divide x. All these edges are actual inverse words E^6 or E^(e-1)O, prefix-free. Every child and every intermediate inverse site exceeds y (including the odd endpoint), so no inverse word returns to the seed even if the seed is periodic. Determinism of the forward map then implies distinct macro paths from y have distinct endpoints. This is a literal rooted tree, not just an address unfolding.

For the previous [7/4 debt potential and intrinsic metric](https://github.com/eliottcassidy2000/each-problem/commit/0457a9011d92305bf2e4a96424c837f21d8d825f), waiting replaces b by max(0,b-24), and odd macros replace b by max(3,b+7-4e). Thus every edge here preserves any preexisting bound B>=3 on the formal debt register. If y is a 3-unit, at least one expanding odd child exists: among the three exponents of correct parity in 1..6 exactly one gives an endpoint divisible by 3, and omitting e=1 leaves at least one. Multiples of 3 have only the wait path. We do not assume y itself reaches 1.

## Sharp exponent

Let s0 be the unique positive solution of
    64^(-s0)+(10/13)^s0+(10/53)^s0=1.
Numerically s0=0.9559513286218766..., strictly between 15/16 and 31/32. This numerical approximation is not a claim of transcendence.

**Theorem.** A probability measure on infinite expanding macro rays from every y>=2 can be chosen so that for every ancestor u and named descendant v,
    Pr(ray passes v | ray passes u) >= (u/v)^s0.
The exponent is best possible simultaneously for all seeds, with constant 1 and the above branch bank. In particular the universal lower mass does not require the seed's membership in the known basin.

Proof. Put S_s(u)=sum over its children x of (u/x)^s. For u>=10, at most two odd macro children are retained: modulo 3 fixes exponent parity, modulo 9 rules out exactly one of the three respective consecutive parity exponents in 1..6. Since the two smallest possible distinct expanding odd exponents of one parity are 2,4, and u/x=3/(2^e-1/u) decreases with both e and u, we have
    S_s(u) <= 64^(-s)+(10/13)^s+(10/53)^s.
Equality at u=10, whose children are 640,13,53. For 2<=u<=9, already S_(15/16)(u)<1; the rational certificate below proves this entirely by integer powers. Each child is larger than u so S_s is decreasing. Hence S_s0(u)<=1 everywhere. Set the transition probabilities to (u/x)^s0 / S_s0(u). They sum to one, each at least (u/x)^s0. Products telescope and give the claimed estimate. The finite-state cylinders are consistent and define the probability on the compact path-address space (finite branching, all nodes have children). At seed 10 the three one-step cylinder probabilities must sum to one: for any s<s0 their required masses would sum to strictly more than one. This establishes sharpness.

Consequences: on any physical antichain A below u, sum_(v in A)(u/v)^s0 <=1, and each marked cylinder within height R*u has conditional mass at least R^(-s0). The same holds for any recurrence of folded sectors provided one keeps the actual injective mark and restricts to this physical bank. This is complementary to counting many descendants: an individual branch has a scale-priced occupancy guarantee, not an unconditional bound on the density of the basin.

No absolute positive lower bound across all disjoint cylinders is possible in any branching tree with arbitrarily large antichains, by total probability one. In particular a single finite measure cannot put the same positive mass on all distinct physical vertices. The e=1 macros can decrease physical height, so this unweighted inverse-height estimate is not a bound for them. For the full guarded tree rooted at 5 the earlier W=x*2^(63b/256) has W(child)/W(parent)>=20/19 and at most three children. Uniform conditional branching probabilities then give mass >= (W(u)/W(v))^22, because (20/19)^22>3. At bounded debt this implies a weaker scale-priced physical bound. These distinct results should not be merged into a claim that every integer is in one component.

## Exact certificate
All bounds below are computed by binary search for floor(10000*(u/x)^(p/q)), comparing m^q*x^p <= 10000^q*u^p. Sum the floors for a lower bound and floors+1 for an upper bound. At p/q=15/16 the upper numerators for u=2..9 are 4439,203,8886,5380,203,2872,1294,203, all <10000. For u=10 the lower numerator is 10115; at 31/32 the upper is 9922. Thus s0 is in the stated interval. One may reproduce in JS:
```js
function children(u){let a=[64n*u];for(let e=2n;e<=6n;e++){let z=2n**e*u-1n;if(z%3n===0n&&(z/3n)%3n!==0n)a.push(z/3n)}return a}
function flo(a,b,p,q,D=10000n){let l=0n,r=D;while(l<r){let m=(l+r+1n)/2n;if(m**q*b**p<=D**q*a**p)l=m;else r=m-1n}return l}
for(let u=2n;u<=9n;u++)if(children(u).reduce((s,x)=>s+flo(u,x,15n,16n)+1n,0n)>=10000n)throw Error("small seed");
if(children(10n).reduce((s,x)=>s+flo(10n,x,15n,16n),0n)<=10000n)throw Error("lower");
if(children(10n).reduce((s,x)=>s+flo(10n,x,31n,32n)+1n,0n)>=10000n)throw Error("upper");
if(20n**22n<=3n*19n**22n)throw Error("guarded metric");
```
An additional exact integer scan of 9,999 seeds 2..10,000 checked the simpler exponent-one inequality and strict physical expansion.

## Archive bridges
- [Wrapped Gaussian Kraft duality](https://github.com/eliottcassidy2000/math/commit/8d4a02018554c45cab275739ca6c928b48462311): the mass equation here likewise fixes a sharp exponent from a decreasing budget function, but is a literal branching bound rather than a rounding entropy result.
- [Countable hidden Frobenius bit graph](https://github.com/eliottcassidy2000/math/commit/4bb5d9861cf5ae3a202c99df613eab1aa4d8bedb): finite marginal agreement alone need not yield a countably additive joint measure; here the actual prefix-consistent transition probabilities construct that measure.
- [Dyadic/ternary Carleson guard gap](https://github.com/eliottcassidy2000/math/commit/eb580a826388e344efef26d4290c6515b78fb368): checking arbitrary boxes can lose union mass in a product carrier. By contrast, the single-tree disjoint antichain is exactly a probability event, so the charge inequality needs no box-to-union theorem.
The peer's GLn bump argument uses translation-invariant Haar lower balls to extract uniform depth. Here the sharp local mass is conditional on a marked physical branch and scale. Whether such a bound can force global descent or a proof that the entire positive integer graph has one basin is still open.
