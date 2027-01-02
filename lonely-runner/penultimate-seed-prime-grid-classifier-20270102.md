# Prime-grid classifier for the penultimate-skip seed, with sharp finite cutoff

Chronological transfer 2566. Read [actual S45](https://github.com/eliottcassidy2000/math/commit/56afd98058e4548cc1f8bcec5116c73aabb7058a), [HYP-2899](https://github.com/eliottcassidy2000/math/commit/dd9acee254c2cae9205c0d36d73367a762637772) and [HYP-2876 correction](https://github.com/eliottcassidy2000/math/commit/a0b17cb75dfa7869d73c8344f10006c37a2c03ad). The archived LCM family indeed refutes a fixed finite rational denominator bank. It does NOT refute every finite/combinatorial proof strategy. Its low-prime radical argument also conflates a core runner divisible by p with the added runner divisible by p. Here is a complete all-height prime-grid classifier for its actual penultimate-skip seed, extending the earlier [consecutive-core phase classifier](https://github.com/eliottcassidy2000/each-problem/commit/2f401c0263fd4bc50db22548f5528ccba1bebbdb).

## Theorem

Let k>=3, B_k={1,...,k-1,k+1}, h=1/(k+2), and add V>=k+2. A prime p is blocked when no numerator a on its grid gives min_{s in B_k union {V}} ||sa/p||>=h.

Let j be the least integer >=2 coprime to k, and
T_k={0} union {+bk,-bk : 1<=b<=floor(j/2)}.
For every sufficiently large prime, p is blocked iff V mod p belongs to T_k. For k=12, the exact sharp cutoff is p>2339: the five classes are 0, ±12, ±24. At p=2339 the centered phase 36 is also blocked.

## Proof and effective general threshold

Use the [proved maximum formula](https://github.com/eliottcassidy2000/each-problem/commit/7404ce22b792479924fe866c508dd7c5f0c51786): for v>=k+2 the maximum is 1/k if k does not divide v; for v=bk, b>=2 it is max(h,b/(bk+j)). A nonzero v<k+2 other than k duplicates a seed speed; v=k is the consecutive family with maximum h. So precisely the nonnegative physical speeds v in {0,k,2k,...,floor(j/2)k} lack a strict witness (v=0 gives zero everywhere). For p>k+2 the tight cases cannot witness exactly h either, because every grid distance is an integer divided by p, and h cannot equal such a distance. This proves blockedness of all the specified mod-p classes for every p>k+2.

To bound the other phases, use the [exact seed high-clearance interval lemma](https://github.com/eliottcassidy2000/each-problem/commit/db32929faae193c59259d9be09753bf3441de92b). At c/k with c coprime to k, write u=c^-1 mod k, w=k-u, and let rho_-=u, rho_+=w except replace slope 1 by k+1. The closed interval around this peak of radii 2/(k(k+2)rho_-) and 2/(k(k+2)rho_+) is safe for the core. Let ell be the largest of these lengths:
ell=max_{u in U(k)} 2(rho_-+rho_+)/[k(k+2)rho_-rho_+].

Reduce V to its centered signed representative mod p, with absolute value v. If p is blocked, all A consecutive integer numerators in this fixed interval have centered apex residues in (-p/(k+2),p/(k+2)). Differences of consecutive residues lie in (-2p/(k+2),2p/(k+2)), strictly inside (-p/2,p/2) as k>=3. All differences are consequently the same signed representative. Hence (A-1)v < 2p/(k+2), and A>=p ell-1. For p>=C=ceil(4/ell), A-1>=p ell/2, so v<4/[(k+2)ell]. Therefore v<=R=ceil(4/[(k+2)ell])-1.

For any nontight v the maximum exceeds h by at least
epsilon=min(2/[k(k+2)], (2b0-j)/[(kb0+j)(k+2)]), b0=floor(j/2)+1.
Indeed for multiples past the tight shelf the second expression is the smallest strict gap by monotonicity in b; every other positive phase attains 1/k. Round an optimal continuous time to the nearest p-grid point. The min distance is max(k+1,v)-Lipschitz, so the loss is <=max(k+1,R)/(2p). For p>H=max(C,ceil(max(k+1,R)/(2epsilon))) this is less than epsilon, contradicting blockedness of a nontight phase. This proves the infinite theorem; no random or asymptotic equidistribution argument is used.

At k=12 the peak c=5, u=5, w=7 has ell=1/245 (left radius 1/420 and right radius 1/588), so C=980 and R=69. j=5, b0=3, epsilon=1/574, H=19803. The remaining finite grid proof is below.

## Sharp finite replay

For k=3..20, check every prime k+2<p<=H. For p<C test all centered phases; for p>=C the proved bound R suffices. Use exact integer inequalities (k+2)*min(as mod p,p-as mod p)>=p, reflecting a across zero to halve the scan. Count additional blocked (p,v) beyond the tight classes (reduced mod p even for small p). All predicted tight classes were blocked. Total 2,886,053 prime/phase comparisons.

| k | theoretical H | additional pairs | largest exceptional p | centered v at that p |
|---:|---:|---:|---:|---|
| 3 | 70 | 5 | 17 | 6, 8 |
| 4 | 462 | 32 | 97 | 8 |
| 5 | 231 | 12 | 37 | 10, 12, 15, 17 |
| 6 | 3128 | 211 | 617 | 18 |
| 7 | 684 | 46 | 101 | 14 |
| 8 | 2755 | 164 | 461 | 16 |
| 9 | 1485 | 92 | 167 | 18 |
| 10 | 5658 | 300 | 661 | 20 |
| 11 | 2730 | 184 | 223 | 22 |
| 12 | 19803 | 963 | 2339 | 36 |
| 13 | 4515 | 244 | 347 | 26 |
| 14 | 16120 | 695 | 1217 | 28 |
| 15 | 6936 | 502 | 461 | 30 |
| 16 | 24255 | 865 | 1693 | 32 |
| 17 | 10089 | 598 | 479 | 34 |
| 18 | 76110 | 2175 | 5023 | 54 |
| 19 | 14070 | 962 | 653 | 38 |
| 20 | 47773 | 1841 | 2531 | 40 |

Replay (integer arithmetic, JS):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let rows=[];
for(let k=3;k<=20;k++){
 let j=2;while(gcd(j,k)!==1)j++;
 let num=0,den=1;
 for(let u=1;u<k;u++)if(gcd(u,k)===1){
   let r=u===1?k+1:u,s=k-u===1?k+1:k-u,a=2*(r+s),b=k*(k+2)*r*s;
   if(a*den>num*b)[num,den]=[a,b]
 }
 let C=Math.ceil(4*den/num),R=Math.ceil(4*den/((k+2)*num))-1;
 let b0=Math.floor(j/2)+1,E=2*b0-j,F=(b0*k+j)*(k+2);
 if(2*F<E*k*(k+2)){E=2;F=k*(k+2)}
 let H=Math.max(C,Math.ceil(Math.max(R,k+1)*F/(2*E)));rows.push({k,j,C,R,H});
}
let H=Math.max(...rows.map(r=>r.H)),sv=new Uint8Array(H+1),ps=[];
for(let p=2;p<=H;p++)if(!sv[p]){ps.push(p);for(let i=p*p;i<=H;i+=p)sv[i]=1}
let checks=0,results=[];
for(const {k,j,C,R,H} of rows){
 let count=0,last=null,lastVs=[];
 for(let p of ps){if(p<=k+2)continue;if(p>H)break;
   let G=[];for(let a=1;a<=(p-1)/2;a++){let ok=true;
     for(let s=1;s<=k+1;s++){if(s===k)continue;let z=a*s%p;if((k+2)*Math.min(z,p-z)<p){ok=false;break}}
     if(ok)G.push(a)
   }
   let max=p>>1;if(p>=C)max=Math.min(max,R);
   let tight=new Set([0]);for(let b=1;b<=Math.floor(j/2);b++){let z=b*k%p;tight.add(Math.min(z,p-z))}
   if([...tight].some(v=>v>max))throw Error("tight outside bound");
   for(let v=0;v<=max;v++){let hit=G.some(a=>{let z=a*v%p;return (k+2)*Math.min(z,p-z)>=p});
     if(tight.has(v)&&hit)throw Error("tight hit");
     if(!tight.has(v)&&!hit){count++;if(last!==p){last=p;lastVs=[]}lastVs.push(v)}checks++;
   }
 }
 results.push({k,H,count,last,lastVs});
}
if(checks!==2886053||results[9].last!==2339||results[9].lastVs.join()!=="36")throw Error("replay");
console.log(results)
```

## Arithmetic consequences and source audit

For the actual covering 13-speed family V=84w, all blocked primes above 2339 are exactly those dividing V(V²-144)(V²-576). Their combined logarithmic prime mass is bounded by the log of that positive integer, at most 5 log V. In particular, primes which do not divide V can be blocked: any chosen p>2339 can be blocked by V=84w≡24 mod p. More generally for r distinct primes p>2339, all 5^r allowed joint phase vectors are realizable, since 84 is invertible mod their product; the density of w blocking all r is exactly 5^r/product p. This is an exact register beyond the radical. The prior LCM counterexample is just the all-zero word in this CRT bank. Its strict continuous margin does not contradict the absent bounded-grid witness.

The archive's modular analogies, three-gap rigidity extrapolation and claim that every proof must use equidistribution are not consequences of its finite tests. This theorem concerns the single explicit core, not arbitrary covering tuples or unrestricted LRC. The CRT phase law is comparable to [the signed-guard phase register](https://github.com/eliottcassidy2000/each-problem/commit/ec5ae14cb523d4d77346c62bfe2ed3606c9644cf) in the Sierpiński work, but gives no positive prime witness there.
