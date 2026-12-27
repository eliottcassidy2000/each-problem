# Chan–Pak: full simultaneous 2,3,5,7 residue coverage with one context

This extends the variable-center 2,3,5 construction using a pair of equal-center guards. For all a≥1 and b,c,d≥0, every odd residue modulo 2^a 3^b 5^c 7^d is the Hamilton-path count of a literal strong tournament in the **same** d_context=1 gate. The two valuation parameters for 3 and 7 are chosen before setting the 5-adic one; the 7 and 5 choices do not change the center.

The [eleven-context note](https://github.com/eliottcassidy2000/each-problem/commit/71f33869e2ef2ee7576516950424729b524d00fd) pins the strong context with H(G₁[U])=36Q_U(2)+H(U) for each nonempty U. For an order join of nonempty slots the quantities H and Q(2) multiply. Indeed, Hamilton paths concatenate, and Q(2)=Σ_{S⊂V} H(U[S])H(U[V−S]), where H(empty)=1. Adjoining a transitive singleton in an order join doubles Q and leaves H fixed.

## Banks and exact arithmetic

- Main slots: H=1, 5, 19, 217, 223, 599, 761, each padded to Q=16384. In particular 217=7·31 is the 7-adic dial, not a unit modulo 7.
- Ternary slots: H=33=3·11, Q=336.
- Guard slots: H=101 or 113, both Q=1372=4·7³. Each contributes three 7-adic powers to the center; swapping guard type changes the offset by the unit ratio 113/101. The unit ratio is realized by choosing a guard, never by dividing a Hamilton count.

Let M=2^a 3^b 5^c 7^d and use the five units g=(19,223,599,761,113/101). Their 2-primary Frattini rows (negative sign mod4, normalized exponent of 5 mod8, sign mod3, quadratic signs mod5 and mod7) are 11001,10011,10100,00101,01011, of rank 5. In the 3-primary Frattini quotient keep **both** the mod9 and mod7 cubic directions: 19² is 1 mod9 but 4 mod7, while 223² is 4 mod9 but 1 mod7. For the 5-primary direction 19⁴−1 has valuation one at 5, and for the 7-primary direction 223⁶−1 has valuation one at 7 (its remainder mod49 is 28). Thus the units generate for all exponents, including omitted small components, by projection and the finite abelian p-group generator test.

Fix r≥max(ord_M(g₅)−1,⌈(d+1)/3⌉) and m≥b+c+d+Σ_{i=1..4}(ord_M(gᵢ)−1). Given odd x mod M, set s=min(v₃(x),b), u=min(v₇(x),d), taking valuations at zero to be infinite. Use r guard slots and m ordinary/ternary slots, s of which are H33. The center is
```
C = 36 · 1372^r · 336^s · 16384^(m−s).
```
Its 3-valuation exceeds s and its 7-valuation exceeds d. Therefore y=(x−C)/(3^s7^u) is well-defined at the reduced modulus and a unit at every surviving 3- or 7-component. Set t=min(v₅(y),c). Reserve u H217 slots and t H5 slots. The target y/5^t divided by the unit 11^s31^u101^r lies in the full reduced unit group. Write it as Πgᵢ^jᵢ with 0≤jᵢ<ord_M(gᵢ). Use j₅ guards of H113 and the remaining guards H101, and the appropriate j₁,…,j₄ main slots. Fill with H1. This yields the actual count
```
C + 33^s 217^u 5^t 101^(r−j₅) 113^j₅ · 19^j₁ 223^j₂ 599^j₃ 761^j₄.
```
There is no division of the realized count, no selection among different contexts, no density conclusion, and no assertion of fixed total order or a contiguous run of absolute counts.

## Historical links

- [Chiral prime-block seam](https://github.com/eliottcassidy2000/math/commit/c5d8eb893952641730cba57535db56bceba3744b): keeps the first genuinely new 7-register visible rather than extrapolating the behavior at 3 and 5.
- [Two corner Smith clocks](https://github.com/eliottcassidy2000/math/commit/d4a706db6872fcbb228f9a37beddd3e5e8866673): separate two clocks even when they have the same prime. Here rank two at the 3-primary quotient is essential because there is also a mod7 cubic clock.
- [Independent prime orientation contrasts](https://github.com/eliottcassidy2000/math/commit/210e8c1fefe58a95433505ce4d26310e13e20e44): checks independence of a named character bank rather than each marginal in isolation.
- [Fixed versus adaptive center atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/ec1f2760c6f43df48ad747785a1f0daf3e8df5c7): do not call the center globally fixed. Its ternary-valuation dependence is retained, while the last two dials keep it fixed.

## Replay

Rows are bit masks. The subset recurrence verifies the nine nontrivial seeds, and the exact modular replay checks all 57,272 odd targets in five registers.

```js
const seeds=[
[5,32,[8,1,3,6]],
[19,256,[30,60,24,48,32,5]],
[217,4096,[62,252,184,48,96,192,13,89]],
[223,4096,[158,252,184,48,224,65,141,40]],
[599,8192,[62,28,56,240,224,194,135,7]],
[761,16384,[68,105,154,1,75,349,268,123,159]],
[33,336,[46,28,56,48,33,2]],
[101,1372,[50,96,59,19,98,72,13]],
[113,1372,[6,28,48,69,9,91,23]]];
function prove(row){
 let n=row.length,N=1<<n, d=Array.from({length:N},()=>Array(n).fill(0)),F=Array(N).fill(0);F[0]=1;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i===j?(row[i]>>j&1):((row[i]>>j&1)+(row[j]>>i&1)!==1))throw Error("not tournament");
 for(let S=1;S<N;S++) for(let i=0;i<n;i++)if(S>>i&1){const T=S^(1<<i);let v=T?0:1;for(let j=0;j<n;j++)if((T&row[i])>>j&1)v+=d[T][j];d[S][i]=v;F[S]+=v;}
 return [F[N-1],F.reduce((z,f,S)=>z+f*F[N-1-S],0)];
}
for(let n=0;n<64;n++){let row=[0,0,0,0],a=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(n>>a++&1)row[i]|=1<<j;else row[j]|=1<<i;
if(prove(row).join()==="5,32"){seeds[0][2]=row;break;}}
for(let [h,q,row] of seeds)if(prove(row).join()!==[h,q].join())throw Error([h,q,prove(row)]);
const G=[19,223,599,761];
function inv(a,m){let b=m,s=1,t=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[s,t]=[t,s-q*t]}if(a!==1)throw Error("nonunit");return (s%m+m)%m;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function group(M){
const gs=G.concat(113*inv(101,M)%M),g=[1],seen=new Set(g);
for(let i=0;i<g.length;i++)for(let y of gs){const h=g[i]*y%M;if(!seen.has(h)){seen.add(h);g.push(h);}}
const ord=gs.map(x=>{let q=x,k=1;while(q!==1){q=q*x%M;k++;}return k;});
return {seen,ord};
}
function pow(a,e,m){let x=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)x=x*a%m;return x;}
function v(n,p,cap){let s=0;while(s<cap&&n%p===0){n/=p;s++;}return s;}
let checked=0;
for(let [a,b,c,d] of [[3,1,1,1],[4,2,2,1],[3,2,2,2],[1,0,1,0],[1,1,0,2]]){
const M=2**a*3**b*5**c*7**d,{ord}=group(M);
const r=Math.max(ord[4]-1,Math.ceil((d+1)/3)),m=b+c+d+ord.slice(0,4).reduce((x,y)=>x+y-1,0),cache=new Map(),Cs=new Map();
for(let x=1;x<M;x+=2){
 const s=v(x,3,b),u=v(x,7,d);
 if(!Cs.has(s))Cs.set(s,Number(36n*pow(1372n,BigInt(r),BigInt(M))*pow(336n,BigInt(s),BigInt(M))*pow(16384n,BigInt(m-s),BigInt(M))%BigInt(M)));
 const C=Cs.get(s),v0=3**s*7**u,Y=((x-C+M)%M)/v0,t=v(Y,5,c),unit=Y/5**t,N=M/(v0*5**t);
 if(!cache.has(N))cache.set(N,group(N).seen);
 const K=Number(pow(11n,BigInt(s),BigInt(N))*pow(31n,BigInt(u),BigInt(N))*pow(101n,BigInt(r),BigInt(N))%BigInt(N));
 if(!Number.isInteger(unit)||!cache.get(N).has(unit*inv(K,N)%N))throw Error([a,b,c,d,x]);
 checked++;
}
}
console.log({seeds,checked});
```
