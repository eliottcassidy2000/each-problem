# Tight Collatz coast returns: exact two-sided CRT splicing

For the [tight-return coordinate](https://github.com/eliottcassidy2000/each-problem/commit/4c8205066ebf707509c951886ce02d058c3d62c8), write x=18Z−28 and F_j(Z)=3^(2j+1)Z/2^(3j+3)+1 for the literal step word W_j=001(011)^j. Here a coast at a boundary refers to the local residue test x mod16∈{0,4,8}; its identification with the terminology involving the whole future is under the stated cap-two assumption. Finite itinerary realization below concerns the literal step words and local boundary marks. There is no assertion that one positive starting integer realizes an arbitrary infinite chain or remains cap-two forever.

**Finite splice.** Prescribe any finite past word P and future word F in the labels j≥0, independently. Put A=Σ_{j∈P}(2j+1) and B=Σ_{j∈F}(3j+3). Normalize the first past boundary by Z≡1 mod3. At the common boundary Z, each of the three chosen terminal future residues z_end∈{0,2,6} mod8 gives exactly one admissible CRT residue class modulo 3^(A+1)2^(B+3). The three classes are distinct. Every class has arbitrarily large positive integer representatives realizing the whole named past and future with the stated local coast marks. In particular one can splice descending j≤8 and ascending j≥9 in any finite order.

**Profinite shift.** For an arbitrary bi-infinite sequence of nonnegative labels, there is exactly one matching state at the origin in ℤ₂×ℤ₃, with all subsequent and preceding states obtained by the affine maps on their arithmetic domains. The two coordinates are the nested future and past cylinders respectively. In general that state need not be the diagonal image of a positive integer.

## Proof

For the past in ℤ₃, begin with the full class 1+3ℤ₃. Each F_j has 3-adic contraction exactly 3^(-(2j+1)); the image is the class with that label encoded by v₃(Z'−1)=2j+1 and unit next digit fixed by the previous class. Hence a specified past gives one class modulo 3^(A+1), unique for that word and preserving Z≡1 mod3. With a fixed endpoint Z' in the class, applying F_j^(-1)(Z')=2^(3j+3)(Z'−1)/3^(2j+1) recovers the intended preceding class and is integral at 3.

For the future in ℤ₂, invert from the chosen terminal class mod8 by the same formula. Each inverse increases fixed precision by 3j+3. The terminal allowed residues are even, so each recovered parent has exactly v₂(Z)=3j+3. Every interior endpoint is in 8ℤ₂, so its parent's odd mantissa is 5 mod8. At the last return the terminal residue may instead be any of 0,2,6, yielding the three allowed mantissas. An empty past or future is allowed, with the corresponding base cylinder unchanged. CRT now applies because the two moduli are coprime. Going backwards through the past is also integral at 2, and forwards through the future is also integral at 3; positivity of every state follows by taking the origin sufficiently large in its class, since all the relevant affine maps and inverses have positive slope. The head and exit formulas then verify ordinary Collatz on the actual parity words. Along infinite label words the precisions tend to infinity in both directions, giving one profinite state; distinct (past,future) itineraries are decoded by v₃ and v₂, respectively.

## Exact forward/backward cost contrast

Relative to the forward coast residue bank {0,2,6} mod8 and the backward bank 1+3ℤ₃, the respective one-label masses are 2^(-(3j+3)) and 3^(-(2j+1)). When restricted to ascending labels j≥9 and normalized within either admissible bank, j−9 has geometric law of ratio 1/8 forward and 1/9 backward. The conditional forward/backward likelihood ratio at j=9+h is (63/64)(9/8)^h; its non-normalized ratio is exactly the real height multiplier 3^(2j+1)/2^(3j+3). Thus the named information comparison and the ordinary ascent compare the very same local factor. The KL divergence of the normalized one-step forward law from the backward law is log(63/64)+(1/7)log(9/8)>0. This is a statement about the two separate Haar laws, not an independence assumption on actual integer orbits. The finite CRT splice also explains why a finite congruence test involving only prescribed local heads cannot rule out all arbitrarily long finite ascending chains.

The missing issue is a **single** finite positive integer with the imposed infinite arithmetic behavior, or proving that none can exist. The CRT classes generally require changing the integer lifts as horizons grow.

## Archive parallels and replay

- [Two-sided marked Cayley cylinders](https://github.com/eliottcassidy2000/math/commit/59d7ecaf2cb7de495c9ac3f8a1086ef090e778de) separate a prescribed finite label word from its physical witness.
- [Two-sided Pascal plateau seam](https://github.com/eliottcassidy2000/math/commit/2b268bff9b0e75c306ea7268d6596b438cedeee2) keeps two exterior input cones independent until the named seam; here the synchronization seam uses coprime clocks instead of XOR.
- [Mondrian conditional valuation](https://github.com/eliottcassidy2000/math/commit/c2c4300928652e5bb3800f3d988124690ac67356) distinguishes the conditional local tail law from its unnormalized mass.
- [Independent endpoint atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/99397dca9b70eba19ec72072dbc22acb47f7d82b) already distinguishes independent finite programming from an infinite Collatz orbit.

The replay checks 243 actual stitched integer chains with two past and two future labels in {9,10,11} and all three terminal marks.
```js
const mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let b=m,s=1n,t=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[s,t]=[t,s-q*t]}if(a!==1n)throw Error("nonunit");return mod(s,m);}
const a=j=>3n**BigInt(2*j+1),b=j=>2n**BigInt(3*j+3);
function past(word){let x=1n,m=3n;for(let j of word){m*=a(j);x=mod(a(j)*x*inv(b(j),m)+1n,m);}return [x,m];}
function future(word,z){let m=8n;for(let j of word.slice().reverse()){m*=b(j);z=mod(b(j)*(z-1n)*inv(a(j),m),m);}return [z,m];}
function stitch(r,m,s,n){return mod(r+m*mod((s-r)*inv(m,n),n),m*n);}
let count=0;
for(let i=9;i<=11;i++)for(let j=9;j<=11;j++)for(let k=9;k<=11;k++)for(let l=9;l<=11;l++)for(let term of [0n,2n,6n]){
 const [r,m]=past([i,j]),[s,n]=future([k,l],term);
 let seam=stitch(r,m,s,n)+m*n;
 let Z=seam;
 for(let q of [j,i]){let u=b(q)*(Z-1n);if(u%a(q))throw Error("past integrality");Z=u/a(q);}
 for(let [idx,q] of [i,j,k,l].entries()){
  if(Z%b(q))throw Error("forward divisibility");
  const w=Z/b(q),X=18n*Z-28n;
  if(w%2n!==1n||w%3n===0n||X<=0n||X%16n!==4n)throw Error("head");
  let y=X;for(let bit of "001"+"011".repeat(q)){if(y%2n!==BigInt(bit))throw Error("physical parity");y=y%2n?(3n*y+1n)/2n:y/2n;}
  Z=a(q)*w+1n;
  if(y!==18n*Z-28n||y<=X||![0n,4n,8n].includes(y%16n))throw Error("physical exit");
  if(idx===1 && Z!==seam)throw Error("seam");
 }if(Z%8n!==term)throw Error("terminal");count++;
}
console.log(count);
```
