# Transfer427 — sparse-gap count is automatic; uniform three-tooth spacing fails asymptotically

Final-index4138 [S128c71/THM-1143](https://github.com/eliottcassidy2000/math/commit/e2a36dfe224ef09857bb5b80262c700b6470bd7f). The archived 800-trial failure of a two-sparse full gap has an elementary all-order reason. In a full a-gap ((j+1/14)/a,(j+13/14)/a), a b-tooth cuts the open gap precisely when its integer center index k lies in

(b(j+1/14)/a-1/14, b(j+13/14)/a+1/14).

The interval length H=(6b+a)/(7a)>1 whenever b>a, so every foreign comb cuts it at least once. The exact count is ceil(right)-floor(left)-1. Three larger combs always cut it at least three times (four or more possible); no two-sparse full gap can exist. This does not assert the same for a truncated core-boundary gap.

The suggested replacement, a uniform spacing improvement 1.295 over the equal split bound, is itself false. Let a=8h, j=h, b=a+2,c=a+4,d=a+6. For sufficiently large h the full a-gap lies inside the actual safe core component (5/42,13/98) of P={1,2,3,4,5,6,7,9} (as proved in transfer425). In scaled coordinates x=a(t-j/a), the gap is (1/14,13/14). For e=2,4,6 the sole foreign tooth has center x=(a/(a+e))(1-e/8), radius a/(14(a+e)). These three teeth have centers tending to 3/4,1/2,1/4, radii tending to 1/14. For large enough a they are disjoint and interior. Each of the four remaining gaps tends in scaled length to 3/28. Thus the ratio of maximum to actual mean tends to 1, and to the archived crude equal-split bound also tends to 1. Meanwhile 7d·maxgap tends to 3/4, strictly below 1. This is a sharp asymptotic obstruction on a named full gap, not a counterexample to the global runner conjecture.

For a=120, j=15, the four pieces in order have lengths
are given by the exact integer replay below. Their normalized maximum is < 0.887 and max/mean < 1.091. In particular the replacement cannot be justified by distinctness of speeds or by existence of one full a-gap in a genuine core component. What is needed is a selector across several distinct physical components or a separate global low-phase corridor.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
let a=120n,j=a/8n,V=[a,a+2n,a+4n,a+6n],D=V.reduce((d,v)=>d/gcd(d,v)*v,14n);
D=V.reduce((d,v)=>d/gcd(d,14n*v)*14n*v,D);
let l=(14n*j+1n)*(D/(14n*a)),r=(14n*j+13n)*(D/(14n*a));
let E=[l];for(let v of V.slice(1).reverse()){let h=D/(14n*v);E.push((14n*(j+1n)-1n)*h,(14n*(j+1n)+1n)*h)}E.push(r);
let G=[0,2,4,6].map(i=>E[i+1]-E[i]),M=G.reduce((x,y)=>x>y?x:y),S=G.reduce((x,y)=>x+y);
if(!(G.every(x=>x>0n)&&7n*V[3]*M<D&&4000n*M<1091n*S))throw Error("failure");
console.log(D.toString(),G.map(String),String(7n*V[3]*M)+"/"+D,String(4n*M)+"/"+S);
```
