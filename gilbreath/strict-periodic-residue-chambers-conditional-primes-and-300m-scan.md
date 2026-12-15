# Conditional realization of strict residue chambers, and a 300-million-prime check

The mixed-periodic flat nonzero first-fold condition has [explicit residue ceilings](https://github.com/eliottcassidy2000/math/blob/02b3a89f49ebda32e597b2949908087a223270c6/research/nemenyi_gilbreath_mixed_periodic_sign_one_third_and_q23_ceilings.md) and [a polynomial phase test](https://github.com/eliottcassidy2000/math/blob/8ff12b0277b70ef6aa012bfc2fbd58ebdb704a09/research/gilbreath-periodic-residue-ceilings-polynomial-phase-automaton.md). There is a precise conditional bridge to primes: **under Dickson's conjecture, every strict modular witness in that calculation occurs on infinitely many actual consecutive-prime windows.** The same holds for arbitrary strict finite fold-sign chambers, provided the specified wheel labels are all nonzero at its primes. Tied chambers require an extra integral compatibility test.

## From a chamber to a prime tuple

Use positive integer half-gaps g, so the successive label increments are 2g. A prescribed sign at every inspected subtraction replaces that absolute difference by its positive or negative signed form. After unfolding, all the strict requirements and half-gap positivity are homogeneous strict rational linear inequalities in g. Assume the chamber is nonempty. If some comparisons are prescribed to be exact ties, add their homogeneous integer equations Ag=0; require a vector satisfying the strict inequalities in that rational subspace. Let Q be an odd wheel modulus, and prescribe raw labels in (Z/QZ)^×. These fix a unique half-gap vector mod Q because 2 is invertible. In the tied case require that vector to lift into the actual lattice ker_Z A, not just into the kernel of A mod Q. This is a Smith-form condition (for a diagonalized equation d_j x_j=0, an exact integral kernel has x_j=0 regardless of the factor d_j mod Q).

Choose an integral lift g₀ satisfying the exact equalities. Let B be the product of primes ≤N, excluding 2 and prime factors of Q, where N is the number of labels. Multiply g₀ by an integer congruent to 1 mod Q and 0 mod B. Add a sufficiently large multiple of BQ times any integral vector in the strict chamber (obtained by rational density in the kernel followed by clearing denominators). This yields positive half-gaps with the right residues, zeros, and signs. The offsets H_i obtained by cumulative summation of 2g are all even; all are zero mod every prime dividing B.

To enforce **consecutivity**, for each undesignated integer offset j between 0 and H_last choose a fresh distinct prime ℓ_j larger than H_last, N and all prime factors of Q. Choose a translate a by CRT: odd, correct mod Q, 1 mod B, and a≡−j mod ℓ_j. Use the modulus M=2BQ∏ℓ_j. Every designated form a+H_i+Mt is nonzero mod the primes of M: in particular H_i−j is a nonzero integer of magnitude below ℓ_j. Every prime not dividing M exceeds N and cannot block all t since at most N residue classes are forbidden. Thus these forms are admissible in the exact sense used in [Maynard's statement of Dickson's setting](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0010437X16007296). Dickson supplies infinitely many t making all designated values prime. All intervening undesignated values are divisible by their fixed ℓ_j and are larger than ℓ_j for large t. Hence the designated primes are consecutive.

For the first-fold periodic residue calculation, there are no ties (the fixed residue is nonzero). Its strict sign chamber is always nonempty: choose a large first half-gap and let the successive half-gaps increase or decrease by 1 as prescribed. The modular witness supplies exactly the requisite half-gap residues and the nonzero raw labels. The conditional equality therefore applies to the entire exact residue ceiling, not just to one chosen sign necklace. It gives no quantitative bound on the height of a first occurrence.

## Unconditional finite scan

An independent segmented sieve of the 16,252,324 odd primes up to 300,000,000 still gives these maximum actual sign lengths. A reported packet must read at least one full period, and its sign period must be mixed.

| q | longest sign word | earliest start attaining it |
|--:|--:|--:|
| 3 | 5 | 4297 |
| 5 | 10 | 16140587 |
| 7 | 10 | 18655243 |
| 11, 13, 17, 19, 23 | no complete mixed period | — |

The scan maintains the most recent mismatch between indices i and i−q. Inside a flat nonzero residue segment, any window covering both ends of that mismatch fails periodicity; moving its left endpoint to i−q+1 is sufficient. It separately requires that a sign change lie inside the candidate window and that its left raw prime exceed q. The witness replay checks every recovered window directly. This is limited to the named moduli and cutoff. Neither the sieve nor Dickson's hypothetical realization settles the unrestricted Gilbreath wall.

## Standalone Node.js replay
```js

const L=300000000,B=1000000, R=Math.floor(Math.sqrt(L)), small=new Uint8Array(R+1), primes=[];
for(let p=3;p<=R;p+=2)if(!small[p]){primes.push(p);for(let x=p*p;x<=R;x+=2*p)small[x]=1;}
const Q=[3,5,7,11,13,17,19,23], S=Q.map(q=>({q,r:0,flat:0,start:0,lastChange:-1,prevSign:0,max:0,best:null}));
const tape=new Int8Array(512), labels=new Uint32Array(512); let n=0,a=0,b=0;
for(let low=3;low<=L;low+=B){
 const hi=Math.min(L,low+B-1),z=new Uint8Array(((hi-low)>>1)+1);
 for(const p of primes){if(p*p>hi)break;let x=Math.max(p*p,Math.ceil(low/p)*p);if(x%2===0)x+=p;for(;x<=hi;x+=2*p)z[(x-low)>>1]=1;}
 for(let u=0;u<z.length;u++)if(!z[u]){
  const p=low+2*u;labels[n&511]=p;
  if(n>=2){
    const s=(p-2*b+a)/2, v=s>0?1:s<0?-1:0,i=n-2;
    tape[i&511]=v;
    for(const C of S){
      const q=C.q,r=Math.abs(s)%q;
      if(a<=q||r===0){C.r=0;C.flat=i+1;C.start=i+1;C.prevSign=0;C.lastChange=-1;continue;}
      if(r!==C.r){C.r=r;C.flat=i;C.start=i;C.prevSign=v;C.lastChange=-1;}
      if(v!==C.prevSign){C.lastChange=i;C.prevSign=v;}
      if(i-C.flat>=q&&tape[(i-q)&511]!==v)C.start=Math.max(C.start,i-q+1);
      const d=i-C.start+1;
      if(d>=q&&d>C.max&&C.lastChange>C.start){
        if(d>=500)throw Error("buffer");
        const P=Array.from({length:d+2},(_,j)=>labels[(C.start+j)&511]);
        const g=P.slice(1).map((x,j)=>(x-P[j])/2),w=g.slice(1).map((x,j)=>x-g[j]);
        if(!w.every((x,j)=>Math.abs(x)%q===r&&(j<q||Math.sign(x)===Math.sign(w[j-q]))))throw Error("period or residue");
        C.max=d;C.best={P,r,sign:w.map(x=>x>0?"+":"-").join("")};
      }
    }
  }a=b;b=p;n++;
 }
 if(low===49000003||low===99000003||low===199000003||low===299000003)console.log([hi,n,S.map(x=>[x.q,x.max,x.best])]);
}
```
