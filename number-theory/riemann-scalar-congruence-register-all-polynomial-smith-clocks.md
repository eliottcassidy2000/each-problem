# Integral scalar-congruence register: every polynomial Smith clock

This extends the [signed ternary companion clock](https://github.com/eliottcassidy2000/each-problem/commit/d7d08edd4385b69501bd90f0475c83949f02648d) and [dyadic clock](https://github.com/eliottcassidy2000/each-problem/commit/8a05ad54fda43845a61d609d786d4f63158d2bab) to arbitrary integral determinant-one matrices, not just companion matrices.

Let A=(a,b;c,d) in SL_2(Z), x=a+d, S=gcd(b,c,a-d)≥0. Record a mod S (actual a if S=0). Then A is scalar mod S, and S is the largest modulus with this property unless A itself is scalar. For any integer polynomial f, reduce f(X) mod X²−xX+1 to uX+v by Cayley–Hamilton. The first Smith factor of f(A) is exactly
```
g = gcd(uS, ua+v).
```
Indeed its entries are ua+v, ub, uc, ud+v; subtract the diagonal entries. Its determinant is u²+xuv+v². If g>0 its second Smith factor is |u²+xuv+v²|/g; if g=0 the matrix is zero. This handles singular polynomial reads as well as powers. In particular all signed power Smith clocks follow from one scalar-congruence register. For S>0 the full set of first Smith factors of A−rI determines S (its maximum) and the residue a mod S (the maximizing r). This is sufficient and necessary for the whole family of named polynomial Smith reads at fixed trace, not a complete conjugacy invariant.

## Every allowed register is realized

For S>0, the exact conditions on x,S,a mod S are
```
S | x−2a,  S² | a²−xa+1.
```
They follow by writing A=aI+SB and comparing trace and determinant. Conversely take T=(x−2a)/S, D=(a²−xa+1)/S² and B=(0,−D;1,T); the matrix aI+SB has trace x, determinant one and scalar modulus exactly S because its lower off-diagonal entry is S. Both divisibilities are independent of the chosen representative a. In particular S² divides x²−4. At an odd prime p every depth 0≤j≤floor(v_p(x²−4)/2) is realized locally (and by integral matrices with S=p^j): select 2a≡x mod p^j. Then 4(a²−xa+1)=(2a−x)²−(x²−4). For x=±2 the depth is unbounded. The scalar cases S=0 are exactly ±I.

## Order at three

For x≡0 mod 3, A mod 3 has exact order 4 and v_3(A⁴−I)=v_3(x) (matrix valuation is minimum entry valuation). This follows from A²=xA−I and A⁴−I=xA(A²−I), where the final factor is a unit mod 3. For x≡±1, put ε∈{±1} with x≡2ε mod3 and z=v_3(A−εI)=min(v_3(S),v_3(a−ε)). If z≥1, the prime-to-three base order is r=1 for ε=1 or 2 for ε=−1, depth t=z. If z=0, reduction is a nontrivial signed Jordan block, exact base order r=3 or 6 respectively. Cayley–Hamilton gives A³−εI=(x+ε)A(A−εI), hence t=v_3(x+ε) (the other sign is a unit mod3). In all cases the exact order mod 3^e is r·3^max(0,e−t), with infinite t allowed. The binomial expansion of (I+3^tU)^3 shows one new digit at each successive cubing when t≥1. No other prime-to-three factor changes that depth.

Example x=7: x≡1, ε=−1, x−2ε=9. The companion has base 6, depth v_3(6)=1; the realization A=(-1,-3;3,8) has determinant 1 and trace 7, congruent to −I mod 3. Its base order is 2, depth 1. Thus its order at every power of three is exactly one third of the companion's at the same trace. More generally x=−2+3^(2j) with j≥1 permits z=j, and the companion has base 6, depth 1. Their orders eventually differ by 3^j. This shows the integral initial lattice choice, not merely splitting or the characteristic polynomial, controls the depth.

## Verification

Direct enumeration of SL_2 matrices with entries −8…8, plus every allowed (x,S,a) with |x|≤60 and S≤32, gives 965 states, including 273 constructed registers; 78165 exact polynomial identities and 4825 direct order calculations. Reproducible JavaScript (wrap inside a function):
```js

const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const I=[1n,0n,0n,1n];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const det=([a,b,c,d])=>a*d-b*c;
const mod=(a,m)=>(a%m+m)%m;
const v=x=>x===0n?Infinity:x%3n===0n?1+v(x/3n):0;
let states=0,poly=0,orders=0,constructions=0;
function check(A){const [a,b,c,d]=A,x=a+d,S=[b,c,a-d].reduce(gcd,0n);
 if(S&&((x-2n*a)%S||(a*a-x*a+1n)%(S*S)))throw Error('state');
 states++;
 for(let u=-4n;u<=4n;u++)for(let w=-4n;w<=4n;w++){let B=A.map((z,i)=>u*z+w*I[i]),g=B.reduce(gcd,0n);
 if(g!==gcd(u*S,u*a+w)||det(B)!==u*u+x*u*w+w*w)throw Error('poly');poly++}
 const residue=mod(x,3n);
 let base,depth; if(residue===0n){base=4;depth=v(x)}else{let eps=residue===1n?-1n:1n;let z=A.map((b,j)=>b-eps*I[j]).reduce((h,b)=>Math.min(h,v(b)),Infinity);base=eps===1n?1:2;if(z===0){base*=3;depth=v(x+eps)}else depth=z}
 for(let e=1;e<=5;e++){let q=3n**BigInt(e),B=I,n=0;do{B=mul(B,A).map(b=>mod(b,q));n++;if(n>6*Number(q))throw Error('bound')}while(B.some((b,j)=>b!==I[j]));if(n!==base*3**Math.max(0,e-depth))throw Error('order');orders++}
}
for(let a=-8n;a<=8n;a++)for(let b=-8n;b<=8n;b++)for(let c=-8n;c<=8n;c++)for(let d=-8n;d<=8n;d++)if(a*d-b*c===1n)check([a,b,c,d]);
for(let x=-60n;x<=60n;x++)for(let S=1n;S<=32n;S++)for(let a=0n;a<S;a++){let T=x-2n*a,D=a*a-x*a+1n;if(T%S||D%(S*S))continue;let A=[a,-D/S,S,a+T];if(det(A)!==1n||A[0]+A[3]!==x||[A[1],A[2],A[0]-A[3]].reduce(gcd,0n)!==S)throw Error('construct');constructions++;check(A)}
return {states,poly,orders,constructions};
```

Three archive comparisons: [dual root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) distinguish named score data from spectra; [wild ternary conductor rings](https://github.com/eliottcassidy2000/math/commit/5e7975bb15f12e2b7f35ab5fef882a880bed0556) distinguish an abstract ring from its embedding; [split/ramified/inert classification proposal](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) motivates separating residue splitting from actual integral depth. These are comparisons, not proofs of Langlands reciprocity or Collatz.
