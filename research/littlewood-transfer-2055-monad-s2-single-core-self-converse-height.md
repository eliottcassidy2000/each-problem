# Transfer 2055 — exact self-converse single-core classes and sharp height separation

Source: [monad-compute S2, HYP-2198](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md). Its all-length gaps H=7,21 are restricted to the stated construction. This strengthens the same signature carrier with genuine class structure and an all-length injective height chart, not a full Chan–Pak result.

## 1. Canonical signatures, exact class count and rigidity

Write L for the length of a canonical bit word s, first bit 1 and last bit 0, attaching a core c to a transitive ordered L-vertex chain. The board is strong: c reaches all via the first, and all reach c via the last. Leading zeros or trailing ones in a noncanonical word instead give singleton source/sink SCCs. Every triangle consists of c and an inversion pair (1,0) of s. Another vertex is a feedback vertex (its deletion transitive) exactly when every inversion contains it, since a tournament is transitive iff it has no directed triangle. Because the first-last inversion is present, that extra vertex must be the first or last chain site. This occurs only for the two star words 10^(L−1), 1^(L−1)0. Switching the first chain site with the core in the first star gives the second presentation, with the remaining transitive order (old chain suffix, old core), so these two words describe a single isomorphism class. For L≥3 it has exactly two feedback vertices. A nonstar has unique core and its chain order is intrinsic; consequently nonstar isomorphism means literal equality of words.

All L≥3 classes are rigid: in the two-core case any automorphism acts trivially on the two cores because no tournament automorphism can swap a pair as an involution (automorphism group has odd order), and then the remaining transitive chain is fixed. In the other case unique core and chain are fixed directly. L=2 is C3, exceptional with three feedback vertices and Aut order 3.

At strong order L+1≥4 there are exactly 2^(L−2)−1 classes. Converse takes reverse complement of s. The star class is self-converse; a nonstar is self-converse exactly if s=reverse-complement(s). Thus for L odd there is one self-converse class, and for L=2m≥4 there are 1+2^(m−1). In the latter case write s=p revcomp(p) where p is the m-bit integer in [2^(m−1),2^m). The star signatures are not in this bank. The star height is 1+2^(L−1).

## 2. Direct Hamilton count and square chart

A Hamilton path is increasing along the chain before and after its visit to c. If one side is empty there are two paths (canonical endpoints). Otherwise let i be the first site after c and j the last before c; their bits must be 1 and 0 respectively. If i<j, all 2^(j−i−1) choices for the intervening sites are legal, while if j<i the cut must be adjacent and contributes once for a 01 contact. Since #10 = #01+1, this proves the archived H=1+2r directly:
H(s)=1+Σ_(i<j,si=1,sj=0)2^(j−i−1)+#10.
Equivalently scanning left to right, append 0 to binary prefix A and previous bit b adds A+b to H (initialize H=1, A=b=0), while append 1 adds nothing. This avoids any use of the conflict polynomial theorem.

For a reverse-complement word, let A be its binary integer, L=2m. The integer obtained by reversing the complements of its bits is also A. Multiplying their binary expansions gives exactly
H=A²/2^L+1+I−E,
where I=#10 and E=Σ_(i>j,si=1,sj=0)2^(j−i−1). We have 0≤I≤L/2, 0≤E<L/2, so the difference of error terms between any two words is bounded by L (strictly). Hence the marked binary square is a uniformly bounded-error height chart.

## 3. Sharp minimum adjacent gap and exact inverse

Let P range over the m-bit integers with leading one. If P is even (increment with no carry), P→P+1 changes only the central 01 of s into 10. The new pair adds two to H; each earlier 1 at index k≤m−3 contributes 2*2^(m−3−k), and each later zero contributes the same by reverse-complement symmetry. Thus ΔH=2+4Σ_(k≤m−3) s_k 2^(m−3−k). For m≥3 the leading one gives ΔH≥2^(m−1)+2, attained at P=2^(m−1).

On an increment with carry, trailing ones of P turn to zeros, giving high positive contributions in revcomp(P), and the earlier 0→1 decreases a lower binary weight. Therefore revcomp(P+1)>revcomp(P), and since A=2^mP+revcomp(P), ΔA>2^m. As A≥2^(L−1), the square term increases by more than ΔA, so ΔH>2^m−2m≥2^(m−1)+2 for m≥5. The only smaller banks m=3,4 have carry gaps 14,26 respectively by exact enumeration; m=2 has heights 9,11. Consequently for EVERY m≥3 this self-converse nonstar height chart is strictly ordered with sharp minimum gap 2^(m−1)+2 and admits binary-search decoding; its exact height endpoints are
min=(2^(m−1)+1)^2, max=(2^m−1)^2+2
(the formulas also hold m=2). The minimum word is 10^(m−1)1^(m−1)0, the maximum 1^m0^m; substitution into the direct count proves the values. Order 3 C3 has H=3.

At fixed odd order 2m+1, these 2^(m−1) heights are distinct, plus the star class (possible collision with one of them). For example at order 5 star H9 equals the nonstar H9; at order 11 star H513 collides as well. This is an exact family with one-dimensional inverse, not a full self-converse or ordinary Chan–Pak spectrum. The entire marked half-word is recovered from the height within this bank, unlike the unrestricted tournament height.

## 4. Replay

Exact [m,min,max,min overall gap,min carry gap] while scanning all 32766 half-words for m=2..15:
```json
[[2,9,11,2,null],[3,25,51,6,14],[4,81,227,10,26],[5,289,963,18,46],[6,1089,3971,34,86],[7,4225,16131,66,166],[8,16641,65027,130,326],[9,66049,261123,258,646],[10,263169,1046531,514,1286],[11,1050625,4190211,1026,2566],[12,4198401,16769027,2050,5126],[13,16785409,67092483,4098,10246],[14,67125249,268402691,8194,20486],[15,268468225,1073676291,16386,40966]]
```
A simple standalone replay is below.
```js
for(let m=2;m<=15;m++){
 let lo=Infinity,hi=0,gap=Infinity,carry=Infinity,last=-1;
 for(let p=2**(m-1);p<2**m;p++){
  const a=p.toString(2),s=a+[...a].reverse().map(x=>1-Number(x)).join("");
  let A=0,H=1,b=0;
  for(const c of s){let u=Number(c);if(!u)H+=A+b;A=2*A+u;b=u;}
  lo=Math.min(lo,H);hi=Math.max(hi,H);
  if(last>=0){gap=Math.min(gap,H-last);if(p%2===0)carry=Math.min(carry,H-last)}
  last=H;
 }
 console.log(m,lo,hi,gap,carry);
}
```
Crosslinks: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [Gauss two-end product law](https://github.com/eliottcassidy2000/each-problem/commit/8576a085820cbca31cce1e9699b84914de29421d) is the unrestricted product counterpart; the reverse-complement shore here removes one register and sharpens the discrete inverse. Ramanujan's and Hardy's reset-free macro bank use two reads or padding to force injectivity; this palindrome uses a single native height without padding.


Independent review confirmed the feedback-core/rigidity proof, square identity, carry/no-carry separation and exact gap. Independent m=3 table 25,31,45,51; m=4 table 81,91,117,127,165,179,213,227, and m=5..9 minimum gaps 18,34,66,130,258 all agree.
