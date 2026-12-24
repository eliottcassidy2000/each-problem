# Deep-positive inverse duality: fixed parity word, all rounded tapes

24 Dec 2026. The companion [deep-negative inverse theorem](https://github.com/eliottcassidy2000/each-problem/commit/b88d6cfdc5493a92b822e5a99465c04d9e9ece21) has a sharp complementary positive statement: there one rounded tape admits all parity tapes; here each admissible parity tape admits all rounded tapes, once target debt covers its total odd count. This is a statement about the [relative rounded carry controller](https://github.com/eliottcassidy2000/each-problem/commit/1eb34d848f9f5bd476a2b09d26299748aaae2bdc).

## Theorem
Choose a target positive state (t,B_0) and a named reverse sequence v_0,...,v_(h−1) of parity-pair classes in {0,1,2,3}. Write j_i=J[v_i], J=(0,1,1,2), C=(0,1,2,5), J_i=sum_(l<i)j_l, J=J_h. Suppose t≥J. Then the entire h-step inverse bank is either empty or has exactly 3^h distinct initial states, one per rounded reverse tape e_i∈{0,1,2}. It is nonempty exactly when
4^h B_0 − Σ_(i=0)^(h−1) 4^(h−1−i)3^J_i C[v_i] ≡ 0 mod 3^J.
In particular, sampling B_0 uniformly modulo 3^J, its probability of nonemptiness is 3^(−J).

Proof: at reverse step i the current debt is t_i=t+i−J_i≥0. The prior debt is t_(i+1)=t_i+1−j_i≥0, and the inverse carry formula is
B_(i+1)=(4B_i−C[v_i]+3^t_i e_i)/3^j_i.
The recovered mark v_i is forced, because multiplying the candidate v=(3^t_(i+1)e_i+B_(i+1)) mod4 by 3^j_i gives −C[v_i] mod4, which equals 3^j_i v_i mod4. Iterating and clearing denominators, all rounded input terms in the numerator are divisible by 3^t since J_i+t_i=t+i≥t. Thus they vanish mod3^J. The final divisibility by 3^J is sufficient for every intermediate division: later added terms are multiples of 3^J_i, and 4 is a unit modulo3. This proves the all-or-nothing tape claim.

For distinct rounded tapes the normalized initial carry B_h/3^t_h differs by the difference of sums Σ e_i (4/3)^(h−1−i)/3. Clearing 3^h, the first differing digit from the low 3-adic end cannot vanish modulo3 after dividing by its power of3. Hence the 3^h initial states for this one parity tape are distinct.

## Exact weighted four symmetry
Take t≥2h and B_0 uniform modulo 3^(2h), so every parity tape satisfies the depth condition. Count marked inverse histories, not distinct states across unrelated parity tapes. The expected unweighted number is
3^h Σ_(v tape)3^(−J) = 3^h (1+2/3+1/9)^h = (16/3)^h.
Weight each history by 3^(t−t_h)=3^(J−h), the ratio of the proposed counting weight 3^(−debt) at the initial state to that at the target. Then expectation is exactly
Σ_(v tape) 3^h ·3^(−J)·3^(J−h)=4^h.
So negative-side reverse branching has a literal 4^h count; positive-side reverse branching has the same **weighted mean**, not a pointwise actual-state isomorphism. Distinct input tapes across different parity words can in principle share an initial state; no global injectivity is assumed. This weighted count supplies a precise candidate reference measure for inverse exposure, not an invariant probability distribution for the physical forward process.

## Replay
For h=1,2,3 check all B_0 mod3^(2h), every parity word, every available input branch, including literal arc validation and all-or-none counts: 584,604 branch checks.
```js
const J=[0,1,1,2],C=[0,1,2,5];let checks=0;
function mod(a,m){return (a%m+m)%m}
function back(t,b,v,e){
 let j=J[v],s=t+1-j,den=3n**BigInt(j),U=4n*b-BigInt(C[v])+3n**BigInt(t)*BigInt(e);
 if(U%den)return null;
 let x=U/den,check=Number(mod(3n**BigInt(s)*BigInt(e)+x,4n));
 if(check!==v)throw Error("mark");return [s,x]
}
for(let h=1;h<=3;h++){
 const N=3**(2*h);
 for(let b=0;b<N;b++){
  let words=Array.from({length:4**h},(_,i)=>Array.from({length:h},(_,j)=>i>>2*j&3));
  for(let w of words){
   let states=[{t:2*h,b:BigInt(b)}];
   for(let v of w){let next=[];for(let p of states)for(let e=0;e<3;e++){
    let out=back(p.t,p.b,v,e);if(out)next.push({t:out[0],b:out[1]});checks++
   }states=next}
   if(states.length!==0&&states.length!==3**h)throw Error("partial");
   if(new Set(states.map(p=>p.t+":"+p.b)).size!==states.length)throw Error("collision");
  }
 }
}
console.log(checks);
```

Three archive bridges: [arithmetic radix transport](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/arithmetic_transport_tournaments_20261209/RADIX.md), [composite digit filtration](https://github.com/eliottcassidy2000/math/commit/2f558a21b9534c69772b239ab3033d97995bf6be), [named forward/inverse common information](https://github.com/eliottcassidy2000/math/commit/316c6af10d061fe3debcf3d9ed2eceecf6a02f1c). This is an exact severe-depth comparison; actual root-reachable distributions and ordinary Collatz remain open.
