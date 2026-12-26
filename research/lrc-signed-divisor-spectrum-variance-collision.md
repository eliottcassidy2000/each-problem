# Same complete signed divisor spectrum, different physical frame variance

Use the section, owner, and Bernoulli conventions of the [signed divisor frame mean](https://github.com/eliottcassidy2000/each-problem/commit/bd575b6b6c2a2af07a39652be0ad3d9d96d3e0d8). Two actual speed sets furnish a collision at \(P=5880\), both in missing section \(s=1\):
\[
E_A=\{1,2,3,4,7,8,10\},\qquad E_B=\{1,2,3,5,7,8,10\}.
\]
The smallest-owner endpoint banks, written \((p,\epsilon,e)\), are
\[
\begin{split}
 A:&\ (2100,+1,2),(2205,-1,8),(2625,+1,8),
 (2640,-1,7),(4032,+1,10),(4095,-1,8),\\
 B:&\ (2100,+1,2),(2160,-1,7),(3240,+1,7),
 (3255,-1,8),(4032,+1,5),(4080,-1,7).
\end{split}
\]
Both have exactly the same nonzero ordered cross-sign gcd ledger:
\[
 (15,2),\ (21,-2),\ (24,-2),\ (60,-2),\ (84,2),\ (105,-2).
\]
In units of \(\pi^2\) the common mean is \(-85601/6482700\). However the two variances of the cross in these normalized units are
\[
 325772200073/296475480000,\qquad
 357273842273/296475480000 .
\]

The first moment can sum each difference class separately. The second moment probes **joint** classes: if \(N(d)\) is the signed ledger indexed by the full residue \(d\), use the kernel \(K_P(t)=P^2-1-6t(P-t)\). The unnormalized second moment contracts \(N(d)N(d')\) against the unit-average of \(K_P(wd)K_P(wd')\), using one common unit \(w\), not two independent units. This kernel is invariant on simultaneous unit orbits of \((d,d')\), not under separate rescalings. The literal replay below computes the endpoint marks and sums all 1344 unit frames in exact integer arithmetic. There is no minimum-size claim, and no unrestricted LRC result.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function lcm(a,b){return a/gcd(a,b)*b}
function ends(E){
 let P=7*E.reduce(lcm,1), own=new Map(),z=Array.from({length:7},()=>[]);
 for(let e of E)for(let p=0;p<P;p+=P/(7*e))if(!own.has(p))own.set(p,e);
 let t=[...own.keys()].sort((a,b)=>a-b);t.push(P);
 let mark=[];
 for(let j=0;j+1<t.length;j++){let m=0;for(let e of E)m|=1<<(Math.floor(e*(t[j]+t[j+1])*7/(2*P))%7);
 let d=127^m;mark.push(d>0&&(d&(d-1))===0?31-Math.clz32(d):-1);}
 for(let j=0;j<mark.length;j++){
  const x=mark[(j-1+mark.length)%mark.length],y=mark[j];
  if(x!==y){if(x>=0)z[x].push([t[j],-1,own.get(t[j])]);if(y>=0)z[y].push([t[j],1,own.get(t[j])]);}
 }
 return [P,z];
}
function ledger(P,pts){
 let d=new Map();for(let [a,x,i] of pts)for(let [b,y,j] of pts)if(i!==j){let r=(a-b+P)%P;d.set(r,(d.get(r)??0)+x*y);}
 let t=new Map();for(let [r,c] of d)if(c){let e=gcd(r,P);t.set(e,(t.get(e)??0)+c);}
 return [Array.from(t).filter(x=>x[1]).sort((a,b)=>a[0]-b[0]),Array.from(d).filter(x=>x[1]).sort((a,b)=>a[0]-b[0])];
}
function varN(P,N){let sum=0n,sq=0n,n=0n,b=BigInt(P);for(let w=1;w<P;w++)if(gcd(w,P)===1){
 let c=0n;for(let [d,v] of N){let t=BigInt((w*d)%P);c+=BigInt(v)*(b*b-1n-6n*t*(b-t));}
 sum+=c;sq+=c*c;n++;
}return [String(sum),String(sq),String(n),String(sq*n-sum*sum)];}
const E=[[1,2,3,4,7,8,10],[1,2,3,5,7,8,10]];
for(const e of E){const [P,bank]=ends(e),[T,N]=ledger(P,bank[1]);
 console.log(P,bank[1],T,varN(P,N));}
```
