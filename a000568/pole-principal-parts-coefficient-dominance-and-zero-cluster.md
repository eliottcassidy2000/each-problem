# Every coefficient in the tournament-count principal part has a controlled sign

Use the [exact normalized A000568 pole formula](https://github.com/eliottcassidy2000/each-problem/commit/1025593f694766ecca5b72096941d314f9ce9735). At x=4^r put y=1−x/4^r, and let P_r(y)=y^(3r+1) times the principal part of F in this local variable. It has degree 3r. Let L=(3r)!·2^(3r²+r)/(3^r r!) be the leading polar coefficient (constant term of P_r). Then for 0<=k<=3r,

    | [y^k]P_r / (L binom(3r,k)) − (−1)^k |
        <= (1+2^(−r))^(r−1) − 1 < 0.285 .

Thus every polar coefficient has the alternating sign of the all-triple contribution; asymptotically that single shape gives all polar coefficients with relative error O(r 2^(−r)), simultaneously even at the residue. The exact next coefficient divided by L is

    −3r + (3(r−1)/5)·2^(6−4r).

For r=1,2 the leading/next pairs are (32,−96) and (655360,−3833856).

## Proof

Write a cycle bank as lengths 2a_i+1, where a_i>=1 and sum a_i=r. With c cycles let j=r−c and s=3r−j. Let z_lambda be the usual cycle centralizer factor and b_int=r+sum_{i<l} gcd(2a_i+1,2a_l+1). The pole contribution is L_lambda y^j(1−y)^s, with

    L_lambda = (s!/z_lambda) 2^[2rs−binom(s,2)+b_int].

For each pair use gcd<=min<=3+(a_i−1)+(a_l−1). Summing gives b_int<=r+3 binom(c,2)+(c−1)j. Substitution bounds the exponent by 3r²+r−rj. The sum of 1/z_lambda over this j is exactly 1/c! times the sum of 1/product(2a_i+1) over ordered compositions of r into c positive integers. Bounding each factor by 1/3 gives an upper bound 3^(−c) binom(r−1,j)/c!. Divide by L, using (3r−j)!/(3r)! times 3^j(r)_j <=1, to obtain

    sum_{lambda: deficit j} L_lambda/L <= binom(r−1,j) 2^(−rj).

Finally binom(3r−j,k−j)<=binom(3r,k) (zero when k<j). Summing j>=1 proves the uniform coefficient bound. For j=1 the sole partition is one 5-cycle and r−2 triples; inserting its exact gcds yields L_lambda/L=(3(r−1)/5)·2^(6−4r). This term is absent when r=1.

## Shape of the polar zeros

P_r(y)=L(1−y)^(3r) H_r(y/(1−y)), where H_r has positive coefficients, degree r−1 and H_r(0)=1. The same coefficient bound shows H_r(z)≠0 if |z|<2^r(2^(1/(r−1))−1) for r>=2. Consequently P_r has a zero at y=1 of exact multiplicity 2r+1 (the single cycle term), and its other r−1 complex zeros all lie within O(r 2^(−r)) of y=1. Indeed if |y/(1−y)|>=K>1 then |1−y|<=1/(K−1). These are zeros of the finite principal-part numerator only, not zeros of F.

Exact integer replay tested 28,628 cycle partitions across r<=30 for the exponent bound and coefficient signs. This is consistent with, but not necessary for, the proof.

Archive parallels: [Paley trace sign runs](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab) offer a distinct example of keeping the signed coefficient order; [growing species size versus lcm](https://github.com/eliottcassidy2000/math/commit/c0b9ea7d6305ef895136eda6f3d1daa5f7138f7d) separates a named-size budget from an orbit product; [reciprocal Laurent trace gate](https://github.com/eliottcassidy2000/math/commit/7c904c6b222674daee8ae0cdc1c46a091274e723) illustrates why a local pole register cannot be replaced by a global cancellation rule.

```js
const fact=[1n];for(let i=1;i<=90;i++)fact[i]=fact[i-1]*BigInt(i);const C=(n,k)=>fact[n]/fact[k]/fact[n-k];function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}let checked=0;for(let r=1;r<=30;r++){const coeff=Array(3*r+1).fill(0n);let L=0n;function add(a){checked++;const w=a.map(i=>2*i+1),s=w.reduce((a,b)=>a+b,0),j=3*r-s;let h=r,z=1n;for(let i=0;i<w.length;i++){z*=BigInt(w[i]);for(let k=0;k<i;k++)h+=gcd(w[i],w[k]);}for(const k of new Set(w))z*=fact[w.filter(x=>x===k).length];const e=2*r*s-s*(s-1)/2+h;if(e>3*r*r+r-r*j)throw Error("bound");const T=(fact[s]/z)*(1n<<BigInt(e));if(j===0)L=T;for(let k=0;k<=s;k++)coeff[j+k]+=(-1n)**BigInt(k)*T*C(s,k);}
function parts(n,m,a){if(!n)return add(a);for(let i=m;i<=n;i++)parts(n-i,i,[...a,i]);}parts(r,1,[]);if(coeff.some((c,k)=>c*(-1n)**BigInt(k)<=0n))throw Error("sign");if(r<=3)console.log(r,String(L),String(coeff[1]));}console.log(checked);
```
