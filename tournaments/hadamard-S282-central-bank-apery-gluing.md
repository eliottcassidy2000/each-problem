# S282 extension (Hadamard pass 213): complete central factories are exact Apéry sets

**Theorem.** For pairwise coprime deletion counts h_i and actual central banks with contiguous normalized digits E_i=[0,m_i], m_i≥h_i−1, write

    D=∏h_i, w_i=D/h_i, S=Σw_i m_i, F=(r−1)D−Σw_i, L=S−F.

Their set of distinct normalized output differences is **exactly the Apéry set Ap(Γ,L)** of the numerical semigroup Γ=〈w_1,...,w_r〉. It has EXACTLY L distinct elements and F+1 holes in [0,S], independent of the individual m_i except through S. Its ordinary support polynomial is

    P_S(z)=(1−z^L)(1−z^D)^(r−1)/∏(1−z^{w_i}).

Increasing one digit maximum m_i by one adds EXACTLY w_i new differences, forming a translated Apéry layer L+Ap(Γ,w_i); all previous differences stay. Thus the exact count-support gluing law is a semigroup ideal difference, not an approximation or an assertion of arbitrary physical bank supply.

Source: [S282 central convolution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session282_chanpak_20261112/central/PROOF.md). It gave the per-residue bounded carry criterion and guaranteed interior. The novelty here is the entire support identity, nested exact layer growth and all-order moment dictionary, conditional on the same actual central banks.

## 1. Terminal residues and the entire support

The inherited physical law gives H=H0+2Σw_i d_i, all other carrier coordinates shared. Distinct arithmetic differences z correspond to actual counts whenever the central banks exist. For every residue vector r_i∈[0,h_i−1], set R=Σw_i r_i. These D values are distinct modulo D by CRT, including h_i=1 (a trivial residue). Every unbounded nonnegative digit choice reduces to r_i plus h_i times a nonnegative integer, so precisely

    Γ = ⨆_{r vectors} (R + D N).

Thus the semigroup series is A(z)/(1−z^D) with A(z)=∏_i∑_{a=0}^{h_i−1} z^{w_i a}=∏(1−z^D)/(1−z^{w_i}). Its highest canonical value is R_max=rD−Σw_i=F+D. Every residue progression starts at R, so the largest missing integer is F, with F=−1 in the all-integers case. Reflection r_i→h_i−1−r_i gives A(z)=z^(F+D) A(1/z), and the semigroup is symmetric: exactly one of z,F−z belongs to Γ for each integer z (using Γ⊂N). This follows from their complementary residues with sum F+D, and carry parameters summing −1.

For the bounded bank each residue vector still occurs, as m_i≥h_i−1, and its allowed carry c ranges consecutively from 0 to C_r=Σ floor((m_i−r_i)/h_i). Put r_i^*=(m_i−r_i) mod h_i and R*=Σw_i r_i^*. Then S=R+R*+D C_r. The support polynomial is therefore

    Σ_r [z^R−z^(S+D−R*)]/(1−z^D)
      = (A(z)−z^(S+D)A(1/z))/(1−z^D)
      = (1−z^(S−F)) A(z)/(1−z^D).

R* ranges bijectively over the same residue vectors, so no multiplicity is introduced by the subtraction. This also proves the identity for empty guaranteed interiors, not only asymptotically large digit maxima.

L=S−F lies in Γ: at minimal digit maxima m_i=h_i−1, L=D; every extra digit increases L by some w_i. For any nonzero L∈Γ, Apéry set Ap(Γ,L)={z∈Γ:z−L∉Γ}; its series is (1−z^L)H_Γ(z). This is precisely the displayed support. Its cardinality is L, since each of the L residues modulo L has a unique least nonnegative semigroup member. Equivalently take z→1 in the rational polynomial: D^(r−1)/∏ w_i=1. The hole count S+1−L=F+1 is independent of the digit maxima, even when the guaranteed interior is empty.

## 2. Exact edge geometry, no double-counted holes, one new layer

The bounded carry criterion gives Γ∩(S−Γ) exactly. Since S≥F+D>F, every nonnegative hole of Γ is in [0,S]. Symmetry of Γ implies its genus is (F+1)/2 (including F=−1). The low holes and their S-reflections are disjoint for complete banks: if both z and S−z had negative carry, then their canonical residues would have sum exceeding S, impossible because R+R*≤S. Thus all F+1 holes are two disjoint reflected copies of the same finite semigroup gap set. This persists even where their *interval envelopes* overlap. When S≥2F+2, the interior [F+1,S−F−1] is full, and its neighboring holes F and S−F force exact sharp endpoints (for F≥0).

For one additional digit in bank i, L becomes L+w_i. Subtract support polynomials:

    P_(L+w_i)−P_L = z^L(1−z^{w_i})H_Γ(z)
                  = z^L Σ_{a∈Ap(Γ,w_i)} z^a.

Every coefficient is nonnegative, so this is the literal new-output layer, exactly w_i distinct values, disjoint from the previous set. Ap(Γ,w_i) is the independent canonical product of residues at the other h_j: take r_i=0 and all r_j∈[0,h_j−1], which gives D/h_i=w_i different residues modulo w_i by CRT; subtracting w_i from any is outside Γ. This is a precise Ferrers-box addition rule on the exposed boundary. For a simultaneous extension with total increment B∈Γ the same proof gives L+Ap(Γ,B). In particular arithmetic support grows independently of which bank acquired the extra digits, if total S is equal; physical source sizes and baseline H0 may still differ.

## 3. All-order uniform-distinct-support cumulants

Use the uniform distribution on DISTINCT difference values (not uniform programs; those have different multiplicities). Its exponential mgf is P_S(e^t)/L. Factor it using (e^(a t)−1)/(a t). From the Taylor series

    log((e^x−1)/x) = x/2 + Σ_{j≥1} B_(2j) x^(2j)/[(2j)(2j)!]

(valid near zero, follows by integrating the Bernoulli generating function), all odd cumulants above order one vanish and

    κ1=S/2,
    κ_(2j)=B_(2j)/(2j) [L^(2j)+(r−1)D^(2j)−Σw_i^(2j)].

In particular Var=[L²+(r−1)D²−Σw_i²]/12. The variance increment of one digit extension is exactly (2Lw_i+w_i²)/12. Under fixed h_i and growing L, the uniform support distribution, divided by S, converges to Uniform[0,1], as its exactly F+1 holes stay bounded in number; no program-multiplicity uniformity is claimed. A fixed budget of moment observations must not be confused with complete physical digit supply.

## 4. Exact controls

225 complete arithmetic bank configurations and 281,350 scalar positions compared against direct digit-set convolution, unbounded semigroup membership and reflected membership. Exact cardinalities, holes, mean and variance all agree. The controls include h=1 and one factor. No simulated arithmetic bank was asserted to be a physical central bank.

```json
[
  {
    "hs": [
      3,
      5
    ],
    "m": [
      3,
      8
    ],
    "D": 15,
    "F": 7,
    "S": 39,
    "L": 32,
    "holes": 8,
    "varianceNumerator": "1215"
  },
  {
    "hs": [
      3,
      7
    ],
    "m": [
      8,
      7
    ],
    "D": 21,
    "F": 11,
    "S": 77,
    "L": 66,
    "holes": 12,
    "varianceNumerator": "4739"
  },
  {
    "hs": [
      5,
      7
    ],
    "m": [
      11,
      12
    ],
    "D": 35,
    "F": 23,
    "S": 137,
    "L": 114,
    "holes": 24,
    "varianceNumerator": "14147"
  },
  {
    "hs": [
      3,
      5,
      7
    ],
    "m": [
      8,
      13,
      12
    ],
    "D": 105,
    "F": 139,
    "S": 733,
    "L": 594,
    "holes": 140,
    "varianceNumerator": "372995"
  },
  {
    "hs": [
      3,
      5,
      11
    ],
    "m": [
      5,
      5,
      25
    ],
    "D": 165,
    "F": 227,
    "S": 815,
    "L": 588,
    "holes": 228,
    "varianceNumerator": "395855"
  },
  {
    "hs": [
      3,
      7,
      11
    ],
    "m": [
      8,
      16,
      22
    ],
    "D": 231,
    "F": 331,
    "S": 1606,
    "L": 1275,
    "holes": 332,
    "varianceNumerator": "1724888"
  },
  {
    "hs": [
      3,
      5,
      7,
      11
    ],
    "m": [
      4,
      12,
      14,
      19
    ],
    "D": 1155,
    "F": 2579,
    "S": 8617,
    "L": 6038,
    "holes": 2580,
    "varianceNumerator": "40219683"
  },
  {
    "hs": [
      1,
      3,
      5
    ],
    "m": [
      1,
      8,
      13
    ],
    "D": 15,
    "F": 7,
    "S": 94,
    "L": 87,
    "holes": 8,
    "varianceNumerator": "7760"
  },
  {
    "hs": [
      3
    ],
    "m": [
      3
    ],
    "D": 3,
    "F": -1,
    "S": 3,
    "L": 4,
    "holes": 0,
    "varianceNumerator": "15"
  }
]
```
Replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let rng=321;function rand(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
let checks=0,states=0,examples=[];
for(let hs of [[3,5],[3,7],[5,7],[3,5,7],[3,5,11],[3,7,11],[3,5,7,11],[1,3,5],[3]])for(let trial=0;trial<25;trial++){
 let D=hs.reduce((x,y)=>x*y,1),w=hs.map(h=>D/h),r=hs.length,m=hs.map(h=>h-1+rand(2*h+1)),F=(r-1)*D-w.reduce((a,b)=>a+b,0),S=w.reduce((a,b,i)=>a+b*m[i],0),L=S-F;
 let bank=new Set([0]);for(let i=0;i<r;i++){let next=new Set;for(let z of bank)for(let d=0;d<=m[i];d++)next.add(z+w[i]*d);bank=next}
 let semi=new Uint8Array(S+1);semi[0]=1;for(let n=1;n<=S;n++)if(w.some(a=>a<=n&&semi[n-a]))semi[n]=1;
 let holes=0,sum=0n,sq=0n;
 for(let n=0;n<=S;n++){let p=!!semi[n]&&!(n>=L&&semi[n-L]);if(p!==bank.has(n)||p!==!!(semi[n]&&semi[S-n]))throw Error("support");if(!p)holes++;else{sum+=BigInt(n);sq+=BigInt(n)**2n}states++;}
 if(bank.size!==L||holes!==F+1||2n*sum!==BigInt(S)*BigInt(L))throw Error("mass");
 let varianceNumerator=BigInt(L*L+(r-1)*D*D-w.reduce((a,b)=>a+b*b,0));
 if(12n*(BigInt(L)*sq-sum*sum)!==varianceNumerator*BigInt(L)**2n)throw Error("moments");checks++;
 if(trial===0)examples.push({hs,m,D,F,S,L,holes,varianceNumerator:varianceNumerator.toString()})
}
return{checks,states,examples}
```

## 5. Three fresh archive connections

- [opus:2026-03-21:S150](https://github.com/eliottcassidy2000/math/commit/9062b803334099b25e1f34d3781ee122e8b44bd4): shadow/PCA distinction: the complete support really is compressed to one scalar S once the deletion-type semigroup is fixed, whereas uniform program frequencies are not compressed by this theorem.
- [klein:2026-07-01:S77](https://github.com/eliottcassidy2000/math/commit/fc7d2208b270af14c28682a668254b52ea2bbf4f): T-join self-converse boundary: paired low/high semigroup holes are a genuine complementary boundary, disjoint even when their containing intervals overlap. No transfer of the conjectural flip-rank bound.
- [opus:2026-07-09:S191](https://github.com/eliottcassidy2000/math/commit/73850d87e464ed0eb11bb6fc860cc83f61533a9a): one-sided moment LP: exact cumulants here derive from a support polynomial; they do not imply actual ownership without the complete physical banks.
Euler's latest 1/8 three-vertex observation theorem is a complementary case where taking fewer named observations loses variance. In the central bank model, the residue geometry is so rigid that the full distinct support and its variance *are* determined by total maximal weight and deletion-type ownership. This is an exact losslessness boundary, not an assertion that arbitrary projected statistics share it.

The missing Chan–Pak step is still supplying complete actual central digit banks at the required types and controlling H0. The arithmetic geometry now makes every extra digit, every hole and every layer explicit.
