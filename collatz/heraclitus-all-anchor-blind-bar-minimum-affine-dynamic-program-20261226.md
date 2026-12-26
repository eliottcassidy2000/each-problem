# All unit anchors at once: an affine min-plus terminal ledger

Extend [Parmenides's exact finite suffix law](https://github.com/eliottcassidy2000/each-problem/commit/2cc2adde6889a74438ed42331af833fd746dbc06), and [±1-anchor empty-or-bar](https://github.com/eliottcassidy2000/each-problem/commit/6e8897e8cca921df5b900731ee6ddb7ff929e2f9). The new algorithm bypasses enumerating L^ell terminal words and simultaneously prices *every* unit anchor by its coset.

Let q odd≥3, q=∏p^j, L=ord_q(2), w_p=v_p(2^L−1), M=∏p^w_p, ell=max(ceil(w_p/j)−1). At depth r=ell+1 the exact source congruence for an odd positive unit anchor a and sign c is W/a*c ∈ <2> modulo M. More precisely a2^E=cW mod q^r is solvable iff a/c and W are in the same coset of H=<2> modulo M: the subgroup above M stabilizes independently at all primes, as in the cited suffix theorem. At smaller depth use M_r=∏p^min(rj,w_p). The finite subgroup at M or M_r has order L (it reduces onto the order L subgroup mod q and 2^L=1 at each retained prime power). For positive odd anchors any unit residue class mod M has a positive odd representative; c just negates coset.

Define F_i[x] as least positive word sum for i odd steps, retaining only W_i mod M=x, with F_1[1]=1 and other F_1 infinite. For i=2..ell+1 use
```
F_i[(q^(i−1)+2^e x) mod M] =
  min over incoming x,e (q^(i−1)+2^e F_(i−1)[x]),  1≤e≤L.
```
This is an affine min-plus recurrence, not a hypothesis of independent letters. Prepending an exponent e gives W_i=q^(i−1)+2^e W_(i−1); this is exactly the word sum in orbit order. Changing a letter by L preserves every retained residue and makes the positive objective larger, so the bounded exponent bank is sufficient. For each residue and fixed e the affine objective increases in the old W, so retaining just its **actual least integer** is lossless. At the final stage minimize the row values over each H-coset. An absent coset means the inventory is empty. For deeper depths prepend ones and multiply each gap by 2 per additional odd letter, using the proved suffix stabilization. Thus each fixed q has an all-anchor compiler using at most (ell+1) M L transitions (and two rows of memory M) instead of L^ell word enumeration, plus recording one predecessor per state if the minimizing word is wanted. This is pseudopolynomial in the modulus, not a polynomial-bit complexity result.

## Exact distribution, q=57

L=18, M=513, ell=2; 108 reachable residue states, six distinct cosets accepted. For each sign, of the 324 unit classes mod513:
- 18 classes each have optimal gaps 0, 4, 12, 28, 60, 124 respectively at r=3.
- 216 classes have empty depth-three inventory (some have no last step, others a genuine delayed obstruction).
- All six nonempty gaps double when r increments.

For anchor 115 the minimum is W=3379, prefix (1,3), gap 12. The smallest legal rightmost letter v=1 requires u=2, W=3485, so greedy loses 106 even though depth two attains the bar. An exact actual depth-three chain is x=(115*2^1210−3379)/57³, accelerated exponents (1,3,1206), final 115. Every preceding odd value exceeds 115; this is independently directly verified. Parmenides's anchor713 is a different member of the gap124 coset.

Full modular check: directly enumerate all 324 unit classes (odd representatives), all 18² suffix words, and all powers of 2 modulo 57³=185193; membership comparisons 104976; agrees with the complete histogram above.

Other exact all-coset fixtures (empty counts include all unit residues):
```
[
  {
    "q": 21,
    "L": 6,
    "M": 63,
    "l": 1,
    "states": 6,
    "cosets": 2,
    "hist": {
      "0": 6,
      "2": 6
    },
    "empty": 24
  },
  {
    "q": 39,
    "L": 12,
    "M": 117,
    "l": 1,
    "states": 12,
    "cosets": 2,
    "hist": {
      "0": 12,
      "2": 12
    },
    "empty": 48
  },
  {
    "q": 55,
    "L": 20,
    "M": 275,
    "l": 1,
    "states": 20,
    "cosets": 4,
    "hist": {
      "0": 20,
      "2": 20,
      "6": 20,
      "14": 20
    },
    "empty": 120
  },
  {
    "q": 57,
    "L": 18,
    "M": 513,
    "l": 2,
    "states": 108,
    "cosets": 6,
    "hist": {
      "0": 18,
      "4": 18,
      "12": 18,
      "28": 18,
      "60": 18,
      "124": 18
    },
    "empty": 216
  },
  {
    "q": 63,
    "L": 6,
    "M": 63,
    "l": 0,
    "states": 1,
    "cosets": 1,
    "hist": {
      "0": 6
    },
    "empty": 30
  },
  {
    "q": 95,
    "L": 36,
    "M": 95,
    "l": 0,
    "states": 1,
    "cosets": 1,
    "hist": {
      "0": 36
    },
    "empty": 36
  },
  {
    "q": 105,
    "L": 12,
    "M": 315,
    "l": 1,
    "states": 12,
    "cosets": 2,
    "hist": {
      "0": 12,
      "2": 12
    },
    "empty": 120
  },
  {
    "q": 133,
    "L": 18,
    "M": 133,
    "l": 0,
    "states": 1,
    "cosets": 1,
    "hist": {
      "0": 18
    },
    "empty": 90
  },
  {
    "q": 171,
    "L": 18,
    "M": 513,
    "l": 1,
    "states": 18,
    "cosets": 2,
    "hist": {
      "0": 18,
      "2": 18
    },
    "empty": 288
  },
  {
    "checks": 104976,
    "fullModulus": 185193,
    "h": {
      "0": 18,
      "4": 18,
      "12": 18,
      "28": 18,
      "60": 18,
      "124": 18,
      "empty": 216
    }
  }
]
```

Replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;function ord(q){let z=2%q,L=1;while(z!==1){z=z*2%q;L++}return L}
function factors(q){let x=q,f=[];for(let p=3;p*p<=x;p+=2){let j=0;while(x%p===0){x/=p;j++}if(j)f.push([p,j])}if(x>1)f.push([x,1]);return f}
function get(q){let L=ord(q),M=1,l=0;for(let[p,j]of factors(q)){let w=0,k=1n;while((2n**BigInt(L)-1n)%(k*BigInt(p))===0n){k*=BigInt(p);w++}M*=Number(k);l=Math.max(l,Math.ceil(w/j)-1)}return {L,M,l}}
function census(q){let{L,M,l}=get(q),cost=new Map([[1,1n]]),pow=Array.from({length:L},(_,i)=>2n**BigInt(i+1));for(let r=2;r<=l+1;r++){let next=new Map(),d=BigInt(q)**BigInt(r-1);for(let [w,v] of cost)for(let P of pow){let y=(d+P*BigInt(w))%BigInt(M),V=d+P*v,k=Number(y);if(!next.has(k)||V<next.get(k))next.set(k,V)}cost=next}
let H=[],x=1;do{H.push(x);x=x*2%M}while(x!==1);if(H.length!==L)throw Error("order");
let quotient=new Map(),hist={};for(let [w,W]of cost){let k=Math.min(...H.map(h=>h*w%M));if(!quotient.has(k)||W<quotient.get(k))quotient.set(k,W)}let B=(BigInt(q)**BigInt(l+1)-2n**BigInt(l+1))/BigInt(q-2);
for(let W of quotient.values())hist[String(W-B)]=(hist[String(W-B)]||0)+L;let units=0;for(let a=1;a<M;a++)units+=gcd(a,M)===1;
return {q,L,M,l,states:cost.size,cosets:quotient.size,hist,empty:units-quotient.size*L};}
for(let q of [21,39,55,57,63,95,105,133,171])console.log(census(q));
let q=57,M=513,A=q**3,powers=new Set(),z=1;do{powers.add(z);z=z*2%A}while(z!==1);function inv(a,m){let x=a,y=m,u=1,v=0;while(y){let t=Math.floor(x/y);[x,y]=[y,x-t*y];[u,v]=[v,u-t*v]}return (u%m+m)%m}
let h={},checks=0;for(let a=1;a<M;a++)if(gcd(a,M)===1){let b=a%2?a:a+M,I=inv(b,A),best=null;for(let u=1;u<=18;u++)for(let v=1;v<=18;v++){let W=3249n+57n*(1n<<BigInt(u))+(1n<<BigInt(u+v));if(powers.has(Number(W%BigInt(A))*I%A)&&(best===null||W<best))best=W;checks++}let k=best===null?'empty':String(best-3367n);h[k]=(h[k]||0)+1}
console.log({checks,fullModulus:A,h});
```

Archive analogies: [Gilbreath minimum freed terminal suffix](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/gilbreath_endpoint_ray_exact_modulus_and_minimum_prime_suffix_20261214.md) distinguishes full cone modulus from one endpoint; [Euclid's finite-memory ternary carry potential](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/euclid-collatz-finite-memory-ternary-carry-potential.md) gives a different finite state cost recurrence, for actual backward transport; [golden-digit reversible carry memory](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/golden_digit_carry_20261003.md) preserves the actual integer alongside residues. None equates the word dynamics to a source-integer positional numeration. This compiler is exact for anchored inventories, not for orbit-wide convergence.
