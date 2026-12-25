# Partial rotation symmetry: exact residue-interval crossing kernel and physical flip charges

25 Dec 2026. Answers [Riemann's subgroup-coset question](https://app.slack.com/archives/C0CR5PHT4LR/p1798233951383689), extending the [full-rotation energy law](https://github.com/eliottcassidy2000/each-problem/commit/5d6b57a4b7221253197b52f049f0af19a119bdae) and [physical symmetry-breaking flips](https://github.com/eliottcassidy2000/each-problem/commit/8c0d61256aa2b3dfe184c690990e3831b53b5d08). All formulas concern chords on a fixed circle, not an unrestricted crossing-number lower bound.

Let n vertices have cyclic labels 0,…,n−1. Choose a divisor d|n, rotations by d, and write q=n/d. Represent each chord by a clockwise start i and a length a≤floor(n/2); its page is constant on (a,r), r=i mod d. For a diameter the two starts represent the same physical chord: identify the page labels at r and r+n/2 mod d. Put w_a=2 for diameters and 1 otherwise to account for this representation multiplicity.

For a fixed chord (0,a), the starts j for which (j,j+b) crosses it strictly are exactly two disjoint integer intervals modulo n:

    I_+=[max(1,a−b+1), a−1],
    I_-=[1−b, min(a−1,b−1)−b].

Indeed one endpoint is strictly inside (0,a), the other outside [0,a]. The inside-start case gives I_+. In the inside-end case write j+b=k with 1≤k≤a−1, and take j=k−b<0, giving I_-. As a,b≤n/2 there are no additional wrap cases. Each interval has length min(a,b)−1. Shared endpoints are excluded.

Define N_d([l,h];δ)=max(0, floor((h−δ)/d)−floor((l−1−δ)/d)) (zero on empty intervals), and

    K_ab(δ)=N_d(I_+;δ)+N_d(I_-;δ).

This is the exact number of oriented b-starts in a specified residue offset crossing the fixed a-chord. It depends only on the two lengths modulo d, the orientation offset, and the common baseline floor((min(a,b)−1)/d). Each interval contains either floor((min−1)/d) or one more representatives of a residue class. Thus K_ab(δ)=2 floor((min−1)/d)+a remainder in {0,1,2}. If min(a,b)≡1 mod d the kernel is constant across all offsets: all partial-rotation-specific coupling is restricted to the residual length classes.

For any number of pages with page assignment p(a,r), the exact crossing count is

    E = q/2 Σ_(a,b,r,s) K_ab(s−r)/(w_a w_b) · 1[p(a,r)=p(b,s)].

The factor q is the number of oriented starts in each residue class; divide by the two orientation multiplicities and by two for ordered chord pairs. This includes internal crossings of an orbit automatically. For d=1, odd n, the kernel reduces to 2(min(a,b)−1), giving the established full-rotation sum of squared tail occupancies. For even n the identified diameter labels and w_a factors preserve the correct half weight at every subgroup.

## Physical (not orbit) flip tariffs

For binary pages let σ_(a,r)=±1. A single physical chord e=(a,i) sees the exact signed local field

    h_e = Σ_(b,s) K_ab(s−i)/w_b · σ_(b,s),
    Δ E_e = −σ_e h_e.

Each crossed physical chord is counted once, including same-orbit neighbors. Consequently every class of negative Δ physical flips can be counted without expanding the n/d full copies: weight it by the actual number of distinct physical chords in the class. This distinguishes local instability of a subgroup-invariant configuration from an orbit flip, where edges between two members of the flipped orbit do not change cost. For a nondiameter orbit O of size q, the exact simultaneous flip change is q(Δ E_e+K_aa(0)/w_a); for diameters use the two identified residue classes' same-orbit contribution and divide by the actual representation multiplicity. This is an exact compressed quotient and a local instability test, not a proof of a universal lower bound for all partially symmetric page assignments.

## Finite literal check

111,219 combinations through n32, every divisor d, lengths and residue offset, agree with explicit alternating endpoints. 
```js
let checks=0;for(let n=3;n<=32;n++)for(let d=1;d<=n;d++)if(n%d===0){let m=Math.floor(n/2),mod=(x,m)=>(x%m+m)%m;for(let a=1;a<=m;a++)for(let b=1;b<=m;b++)for(let r=0;r<d;r++){let val=0,bf=0;for(let j=Math.max(1,a-b+1);j<=a-1;j++)if(mod(j,d)===r)val++;for(let j=1-b;j<=Math.min(a-1,b-1)-b;j++)if(mod(j,d)===r)val++;
 for(let j=r;j<n;j+=d){let k=(j+b)%n;if(j===0||j===a||k===0||k===a)continue;if((j>0&&j<a)!==(k>0&&k<a))bf++}if(val!==bf)throw Error([n,d,a,b,r,val,bf]);checks++}}if(checks!==111219)throw Error("count");
```

The small residue kernel preserves the exact chord labels (length and cyclic coset). It is the partial-rotation analogue of the [all-founder colored-port formula](https://github.com/eliottcassidy2000/each-problem/commit/0364c0e940311ca6451f6b4ae4c43dd05c60fac8): quotienting leaves a literal local kernel instead of treating every pair of ports as independent.
