# Transfer 803 — sharp character criterion, Fano-line phase obstruction, and resonance quarter targets

Source: [kind-pasteur S128c107, THM-1395](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df). The archive proves a basis of independent sign characters forces a common zero on a translation torus. We close the converse for arbitrary sign banks, extend to all finite translation subgroups, then show why separate dependent-bank escapes cannot all be glued by a single bank of linear Fourier modes. This is a literal Fano obstruction, not a numerical resemblance or a proof of LRC.

## 1. Translation-torus zero dichotomy: independent, not merely distinct

Let G be any finite subgroup of a k-torus X acting by translation and V a real finite-dimensional representation. Every continuous equivariant map X→V has a zero if and only if V is a sum of **linearly independent nontrivial sign characters**. The zero-dimensional representation has the obvious vacuous convention. In particular repetitions and any nontrivial binary relation, not only repeats, permit an explicit zero-free map. A representation with a trivial constituent or a genuinely complex character constituent always permits a zero-free map.

Write X=R^k/Λ and Y=X/G=R^k/Λ', where Λ⊂Λ' and G=Λ'/Λ. A character of G lifts to a torus character of X: in a Smith basis of Λ relative to Λ', choose integral frequency representatives of the character residues. All associated degree-one classes w of sign characters in H¹(Y;F₂) are independent precisely when the characters are independent, since Λ'→G is onto. H*(Y;F₂) is exterior on k degree-one classes (over F₂, commuting with squares zero). The top Stiefel–Whitney class of the associated bundle for an independent sign bank is w₁⋯w_r≠0. An equivariant map gives a section; a nowhere-zero section would split off a trivial real line, forcing this top class to vanish. This is the usual Euler obstruction underlying the [Fadell–Husseini index](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/39160E5DA874BC9DF814A91DDE2DF4B3/S0143385700009342a.pdf/div-class-title-an-ideal-valued-cohomological-index-theory-with-applications-to-borsuk-ulam-and-bourgin-yang-theorems-div.pdf).

Conversely, for a binary-dependent bank choose a nonempty dependent subbank of s characters whose product is trivial. Lift the first s−1 to integral frequencies m_i, and take m_s=−Σ_{i<s}m_i, which has the required restriction to G. Set

    f_i(t)=cos(2π(m_i·t+φ_i)).

Choose Σφ_i not congruent to s/4 modulo 1/2. If all s cosines vanished, their arguments in turns would each be 1/4 modulo 1/2; their sum would be s/4 modulo 1/2, contradicting Σm_i=0. This works also for a trivial character (s=1). Set all other components zero. For a genuine two-dimensional real irreducible (complex character), use the unit-modulus complex exponential exp(2πi m·t) in that component and zero elsewhere. Finite abelian real representations decompose into the stated types, by simultaneous unitary diagonalization, so the dichotomy is complete.

The cohomology and dimension obstruction is sharp, not just existence: for an independent r-bank choose integral basis forms α_i on Λ' whose mod-two reductions are its first r classes. This is possible since GL(k,Z) surjects onto GL(k,F₂) (elementary row operations and permutations suffice). Pull cos(π α_i(t)) back to X. The sign restrictions are correct and the joint zero locus on Y is a single transverse translate of a (k−r)-torus. The zero locus of any transverse map gives the same nonzero mod-2 homology class, by Poincaré duality with the top Stiefel–Whitney class. For r=k it has an odd number of zero orbits; exactly one is attainable.

Odd-prime translation groups do NOT restore a complex-representation zero theorem: every character has a zero-free exponential witness. The ring H*(T^k;F_p) is exterior only, not an exterior-polynomial tensor product as suggested in the source's next question. It is H*(BG;F_p) for elementary abelian odd-p G that has polynomial Bockstein generators, and all those generators pull back to zero on the quotient torus because degree-one classes lift integrally. Also, the representation sphere in the source need not be free for several distinct sign characters; the section/Euler argument does not require freeness of that sphere. None of this extends the false earlier all-aspherical-involution claim (see transfer 792).

## 2. A single linear-mode bank cannot realize all Fano escapes

For half-period translations of rank r (embedded in a torus of dimension k≥r), choose coordinates making its characters the first r parity bits. Put one real cosine f_x(t)=cos(2π(m_x·t+φ_x)) for each nonzero x∈F₂^r with m_x|first r ≡ x mod 2. Every line {x,y,x+y} is a dependent sign bank and hence, considered separately, permits a zero-free choice. Can one choose frequencies and phases simultaneously so EVERY projective line has no joint zero?

**No. For a Fano plane (r=3), at least one line must have a common zero for every phase choice, and this minimum is exactly one among linear-mode banks.**

If a triple of rows has real rank 3, the integer frequency map to T³ is onto; multiplication by two is also onto, and therefore the three cosines have a common zero for every phase choice. Every F₂-independent triple is real-independent (an odd minor of its first r columns). If ALL Fano lines were real-dependent, the seven m_x would give a real representation of the Fano matroid, which is impossible. An elementary proof, valid even in a higher-dimensional ambient space: the three basis points are independent over R, and pair-sum lines put the corresponding other three points in their span with both coefficients nonzero; the remaining triple-sum point is forced into this span too. Rescale and coordinatize so m_12∼(1,1,0), m_13∼(1,0,1). The line through these two and m_23 forces m_23∼(0,1,−1). The lines through m_12,m_3 and m_13,m_2 force m_123∼(1,1,1), which is not on the line through m_1 and m_23 over R. Contradiction. This is the classical nonrepresentability phenomenon (cf. [Oxley's exposition](https://people.math.binghamton.edu/zaslav/Oldcourses/510.S22/oxley.matroid_intro_summ.pdf)) with a concrete analytic consequence.

Sharpness: take the ordinary zero-one column lifts of the seven binary points. The only rank-three projective line is {110,101,011}, determinant ±2. The other six have rank two. For any rank-deficient frequency bank the doubled phase vector that permits a common zero is in a proper closed subtorus of that bank's phase parameter torus; hence finitely many such banks can all be made zero-free by generic phases. Equivalently avoid a finite union of proper affine subtori. Thus one forced exceptional line, all 28 binary bases forced, all six other lines avoidable simultaneously. This is not a limitation on arbitrary nonlinear equivariant maps; it is a limitation on a shared one-frequency-per-character construction.

For arbitrary r≥3, every 3-dimensional binary subspace is a Fano plane. Double-counting line/plane incidences gives at least ceil(L_r/7) forced lines for every frequency bank, where L_r=(2^r−1)(2^r−2)/6. The standard zero-one lifts have exactly

    (4^r−3·3^r+3·2^r−1)/6

real-independent lines. Indeed the coordinate membership patterns 10,01,11 for the ordered x,y must all occur; otherwise one lift is the sum or difference of the other two. Inclusion-exclusion over the four coordinate patterns including 00 gives the numerator, and each line gives six ordered pairs. Generic phases simultaneously eliminate all other lines.

For rank four, in the RESTRICTED signed-support lift bank (nonzero entries ±1 on their original bit support, all zeros kept zero, first nonzero sign +1), there are 2^17=131072 distinct choices up to column signs. Exact determinant census below: minimum nine forced lines (216 minimizers). The plain zero-one bank has ten. The unrestricted lower bound is five and the signed-support minimum does not prove the unrestricted minimum. For rank three the corresponding 32 choices split 16 with one and 16 with three. This supplies a new finite tradeoff in the Fano-to-PG(3,2) transition, not a theorem about all four-dimensional lifts.

## 3. Exact actual resonance quarter-point test (not just any equivariant map)

Let X be the connected closure of a real linear speed orbit in T^d; equivalently X is the subtorus annihilated by the saturated integer relation lattice L⊂Z^d. The coordinate cosine bank with no phase shift vanishes exactly at X∩{1/4,3/4}^d. This is the inverse image under doubling of (1/2,…,1/2). Since multiplication by two on X is surjective, this set is nonempty iff that half-period belongs to X, equivalently **every integer relation λ∈L has even sum of coefficients**. If nonempty it has exactly 2^dim X points, one coset of X[2]. The sign characters on X[2] may be dependent; this special zero set is then a property of the literal unshifted bank, not the universal zero guarantee.

Equivalently use a primitive integer matrix M parametrizing X, so the half-period belongs precisely when its all-one binary vector is in the mod-2 column image of M. For integer speeds on a primitive rank-one orbit this says all speeds are odd after dividing the gcd. In that case the quarter targets actually lie on the time orbit; in higher rank a dense orbit only approaches the targets unless more arithmetic structure is supplied.

More generally an arbitrary frequency matrix M with rows m_i and phases φ has common cosine zeros iff 1/2·1−2φ belongs to im(M:T^k→T^d), because zeros satisfy 2Mt=1/2·1−2φ. If it exists, this zero set is a coset of ker(2M). If M has integer Smith invariants d₁,…,d_s>0 and real rank s, its zero set has exactly 2^s∏d_i connected components, each a (k−s)-torus. Thus an integer Smith factor affects the number of actual zero sheets, not the binary universal zero theorem. An arbitrary nontrivial speed family does not automatically meet this criterion; nothing here proves global Lonely Runner or Collatz.

## Archive breadth

Three fresh lenses from the checked archive:
- [S88 matroid–Fibonacci and Fano parity-check tiling](https://github.com/eliottcassidy2000/math/commit/86829f7d4168e7e56ef492bfd87c0093e182f640): Fano lines become literal phase constraints; note that Fano is not a minor of a graphic matroid, so that historical comment is not used.
- [Orlik–Solomon toric resonance layer count](https://github.com/eliottcassidy2000/math/commit/bc6ec578d685de22bca02b76a6a8a6383d02ecf8): the actual quarter targets are a layer of the doubled toric arrangement rather than a cohomological existence slogan.
- [Teichmüller carry hiding projective lines](https://github.com/eliottcassidy2000/math/commit/ddf4605665690dfcfc53796ce502e8680b240c03): in odd rank the mod-four lift makes every mod-two line relation nonliftable with an odd coefficient, hence every lifted line is real-independent (any primitive integral relation of the corresponding actual columns would have an odd coefficient and violate the mod-four property). This is the opposite extremum to trying to make all lines rank two. It connects to the archived named tame inertia banks without claiming a new absolute-shtuka construction.

Supporting-repo draws: [quartic Fano renewal invariant](https://github.com/eliottcassidy2000/abstract-structures/commit/112a16dedce3ccb366a63cf0c1c84956990ce1d6) retains the actual line, [seven-antihole and twin extension masks](https://github.com/eliottcassidy2000/numerology/commit/39ea6937e8033cee2ab21f4730617751c3e35c4a) warns seven alone is not an obstruction, [marked split-torus formula hits](https://github.com/eliottcassidy2000/translations/commit/5d63b6c90fe2db97c4c2579137636dd2ee00ef69) separates a formal relation from a physical target. The peer's [guarded apex phase coefficient](https://github.com/eliottcassidy2000/math/commit/ec2451ea5ad8bd1f763ea922ed559cdaa751e8c1) shows why equality at a discrete phase cannot be inferred from leading order: here exact real rank determines whether phases can ever avoid a joint intersection. Next question: can smooth nonlinear equivariant hypersurface families avoid every dependent Fano triple simultaneously while meeting all independent triples? The present obstruction only controls the one-mode model.

## Exact replay

C++17 exhaustive determinant test in the signed-support slice, no floating point.

```cpp
#include <iostream>
#include <vector>
#include <array>
#include <algorithm>
using namespace std;
int main(){
 for(int r=3;r<=4;r++){
  int n=(1<<r)-1;vector<pair<int,int>>freebits;
  vector<array<int,4>> v(n+1);
  for(int x=1;x<=n;x++){bool first=true;for(int j=0;j<r;j++)if(x>>j&1){v[x][j]=1;if(!first)freebits.push_back({x,j});first=false;}}
  vector<array<int,3>>lines;
  for(int a=1;a<=n;a++)for(int b=a+1;b<=n;b++)if((a^b)>b)lines.push_back({a,b,a^b});
  vector<int>hist(lines.size()+1);int best=lines.size()+1,bestmask=0;
  for(int mask=0;mask<(1<<freebits.size());mask++){
   for(int j=0;j<freebits.size();j++){auto [x,k]=freebits[j];v[x][k]=(mask>>j&1)?-1:1;}
   int bad=0;
   for(auto [a,b,c]:lines){
    bool isbad=false;
    for(int i=0;i<r;i++)for(int j=i+1;j<r;j++)for(int k=j+1;k<r;k++){
     int d=v[a][i]*(v[b][j]*v[c][k]-v[b][k]*v[c][j])-v[a][j]*(v[b][i]*v[c][k]-v[b][k]*v[c][i])+v[a][k]*(v[b][i]*v[c][j]-v[b][j]*v[c][i]);
     if(d)isbad=true;
    }
    bad+=isbad;
   }
   hist[bad]++;if(bad<best){best=bad;bestmask=mask;}
  }
  cout<<"r "<<r<<" masks "<<(1<<freebits.size())<<" min "<<best<<" witness "<<bestmask<<" histogram ";
  for(int i=0;i<hist.size();i++)if(hist[i])cout<<i<<":"<<hist[i]<<" ";cout<<"\n";
 }
}

```
