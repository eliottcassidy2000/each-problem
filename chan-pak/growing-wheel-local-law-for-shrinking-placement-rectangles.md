# A relative growing-wheel law in shrinking physical placement rectangles

For the [compact induced one-vertex gap construction](https://github.com/eliottcassidy2000/each-problem/commit/ec951931fa7fe842c03b0ce376a1e66df5917503), let m=N−1 range uniformly over its ℓ-bit shell and write
```
x=m/2^(ℓ−1)−1,       y=D/N,
L=D+2N,              R=D+4N.
```
Both tournaments are strong and differ by the indicated induced one-vertex extension. Let I,J⊂[0,1] be intervals (for y and x, respectively), let W be odd and possibly growing, and put d=log₂(2^(ℓ−1)|I||J|). If
```
d/(1+ln W)^2 → ∞,       ℓ·2^(−ℓ)/|I| → 0,
```
then uniformly in I,J and the named residues u,v modulo W,
```
Pr(x∈J, y∈I, L≡u, R≡v mod W)
   = (1+o(1)) |I||J|/W².
```
In particular the coprime-both abundance in this shrinking rectangle is (1+o(1))|I||J|(φ(W)/W)^2. This is local admissibility of actual physical pairs. No implication to prime endpoints is made.

## Quantitative free-cell input

The source identity is D=m+1−2z(m)−(m mod 2), with z the binary pair energy of separation weight 2^max(0,gap−2). On a cell of fixed high and low bits, with the bottom bit fixed, the map (m,z) to (L,R) is affine of determinant 4, hence invertible for odd W. With r contiguous free bits the normalized pointwise error of the (m,z) read relative to W^(-2) is at most
```
O(exp(−c r/(1+ln W)^2) + W exp(−c r))
```
provided r≥C(1+ln W)^2, for absolute positive c,C. Here is a proof of the conditional split used in the growing-wheel discussion.

For the high conductors, use the [forward/reverse block chart](https://github.com/eliottcassidy2000/each-problem/commit/5ccd259afd79a29892d046da9677146ef9b5efc9) of length O((1+ln W)^2), with one guard between blocks, and j=Θ(r/(1+ln W)^2) interlaced X/Y pairs; condition the unused and guard bits. Fixed exterior and guard bits contribute only linear terms on the free banks, including the exceptional short-gap terms. Condition also the reverse X marks and forward Y marks modulo W. If 3 divides W, the unconditioned coordinate of each block lies in one affine class mod 3; otherwise it is unrestricted. After these cosets are divided out, prescribing m mod W is a single unit-coefficient affine equation on the remaining X marks, on a compatible conditioned state. Conditional X density is at most 1.03^(2j) times the uniform density on that hyperplane. Its pushforward to conductor e has the same upper ratio and a fiber of size e^(j−1). Conditional Y marks have atoms at most 1.03^j/e^j. For odd z conductor a, use e=a/gcd(a,9). When e>1 the triangular cross matrix is invertible at e, giving by Cauchy–Schwarz a coefficient of absolute value at most 1.03^(3j/2)e^(-(j−1)/2), uniformly in the conditioned state. The total number of odd characters above e is at most 9φ(e). Summing for odd e≥3 and large enough j gives O(exp(−c j)): first use φ(e)≤e, then bound the tail of Σ e^((3−j)/2) by a decreasing integral. The constraint on m was handled before this sum, so no factor W is lost here.

For the low z conductors 3,9, take disjoint pairs of six-bit slots at offset seven in the free interval. A slot is active when it is 000000 or 010010, probability 1/32. Conditional on activation its two choices are fair. The two alternatives differ in numeric value by 18 at the slot origin, have identical forward and reverse reads mod 9, and change z internally by 2. Their outside couplings in z vanish for these conductors: the slots have end zeros and the cross product therefore uses only long-gap weights. Thus for a joint (m,z) character with z numerator b and m numerator a, mod W, the two active phases are θ_s=(18a·2^s+2b)/W and θ_(s+7). The combination θ_(s+7)−128θ_s has distance at least 1/9 from an integer. At least one phase is at distance ≥1/(9·129), giving a fixed contraction when the pair is active (probability 1/1024). Conditional on the active-slot pattern and inactive data the active alternatives have no cross phase mod 9. Independent pairs yield exp(−c r) for all such joint characters. Fourier inversion only in the numeric coordinate costs W after dividing by the numeric class probability, giving O(W exp(−c r)). The numeric marginal itself is relatively uniform with error O(W/2^r), since the free integer digits run through an interval and their multiplier is an odd-modulus unit. This proves the cell estimate.

## The shrinking-window step

Split x dyadically by a high bits after the leading bit, and the complemented binary radical inverse of m by b low bits. The two sets of marked positions are disjoint when a+b≤ℓ−1, and all product tiles have exactly 2^r points with r=ℓ−1−a−b. The actual y differs from this radical inverse by O(ℓ·2^(−ℓ)), by the literal D recurrence in the source. Take a=ceil(log₂(1/|J|)+d/4) and b=max(1,ceil(log₂(1/|I|)+d/4)). Then r≥d/2−2, and the relative endpoint losses of the grid (including the shift from radical inverse to y) are
```
O(2^(−d/4)+ℓ·2^(−ℓ)/|I|).
```
Sandwich the physical rectangle by unions of whole product tiles, shrinking or enlarging I first by the radical-inverse error. Apply the cell estimate to *all* retained and boundary tiles, so the endpoint loss is relative to the desired residue probability, not an absolute loss multiplied by W². Adding the errors proves the stated law; in particular one can take d of order any diverging multiple of (1+ln W)^2. For fixed I,J this recovers the growing odd wheel, and when one window is macroscopic the other may have width 2^(-ℓ+d) within the stated resolution condition.

Archive lenses: [Hammersley cells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md) keeps both ends of the address; [finite Gilbreath binary entry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gilbreath_binary_entry_20261019/BINARY_ENTRY_AND_EXACT_MIXING.md) distinguishes address mixing from a prime statement; [reversible-prime audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/one_apex_join_mass_20261106_audit_S82/AUDIT.md) separates an exact closed placement law from a number-theoretic sieve conclusion.

The replay checks the literal placement relation, two-ended tile counts and the low 3/9 phase obstruction.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const G=[1,1];
let identity=0,rects=0;
for(let m=2;m<1<<16;m++)G[m]=G[m>>1]+(m%2?0:(m>>1)+((m>>1)&1));
function z(w){let s=0;for(let i=0;i<w.length;i++)if(w[i]==='1')for(let j=i+1;j<w.length;j++)if(w[j]==='1')s+=2**Math.max(0,j-i-2);return s;}
function rev(m,j){let z=0;for(let i=0;i<j;i++)z=2*z+1-((m>>i)&1);return z;}
for(let h=4;h<=13;h++){
 const A=1<<(h-1);
 for(let m=A;m<2*A;m++){
  const d=G[m],w=m.toString(2),p=rev(m,h)/2**h;
  if(d!==m+1-2*z(w)-(m&1)||Math.abs(d/(m+1)-p)>(h+2)/A)throw Error('literal');
  identity++;
 }
 for(let a=0;a<h-2;a++)for(let b=1;b<h-a;b++){
  const aMask=(1<<a)-1,bMask=(1<<b)-1,r=h-a-b-1;
  const cell=new Uint16Array(1<<(a+b));
  for(let m=A;m<2*A;m++){const i=(m>>(r+b))&aMask,j=rev(m,b)&bMask;cell[(i<<b)|j]++;}
  if(cell.some(t=>t!==1<<r))throw Error('cell');
  rects+=cell.length;
 }
}
let phases=0;for(const W of [3,9,15,27,45,63,81]){
 for(let a=0;a<W;a++)for(let b=1;b<W;b++)if([3,9].includes(W/gcd(W,b))){
  for(let s=0;s<6;s++){
   const z0=(18*a*2**s+2*b)%W, z1=(18*a*2**(s+7)+2*b)%W;
   const d=x=>Math.min(x,W-x)/W;
   if(Math.max(d(z0),d(z1))<1/(9*129))throw Error('phase');
   phases++;
  }
 }
}
console.log({identity,rects,phases});
```
