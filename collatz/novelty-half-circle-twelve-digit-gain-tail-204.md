# Exact half-circle twelve-digit selected inverse policy: gain-tail exponent 2.04

This sharpens [Euler's eight-digit 2.08 policy](https://github.com/eliottcassidy2000/each-problem/commit/c825daa1653a8e56e3d7356862df6d90b917bf1c) and our [iid twelve-odd block 2.11 policy](https://github.com/eliottcassidy2000/each-problem/commit/b4b1dad2e1c0508d319ea167f794fdf7b7b43e92). The key is the half-circle exact evaluator from the older minimax transport, now in a multiplicative expectation rather than additive worst-case semiring. The result is a lower tail for the actual maximum legal inverse gain, not a convergence proof.

Let p=3^12, q=p/3=177147. The x≡1 mod3 representatives Y_i=4^i mod p pair with 2Y_i mod p. A legal odd block at a representative has exponent a=2d≥2; its partner has exponent a−1, the same next residue modulo q, and identical three possible lifts mod p. For a trial moment s, weight the 2-shore by 2^s V_i if the 1-shore has weight V_i. On the representative, candidate j=i+d mod q has endpoint z=(Y_j−1)/3, with uniform lift among z,z+q,z+2q; if z≡0 mod3 it gives killed weight0. Thus the Bellman expectation is
    T(V)_i = max_(1≤d≤q) 3^s 4^(-sd) A_(i+d mod q),
where A_j is the mean of lifted weights including the 2^s factor. Delays longer than q cannot improve since endpoint read repeats and discount strictly decreases. The maximum is computed in linear time by a backward circular scan with factor 4^-s. This is exact for the residue-state model; numerical iteration only proposes V and a legal policy.

At s=51/25=2.04, 500 normalized scans on the 177147 representatives yield exact chosen exponents a≤12. Scale V by 10^13, round to positive integers, and lower-bound each (3/2^d)^s by K_d/10^12. For each representative the following exact integer inequality holds with λ=10005/10000:
    K_(a-u) Σ V_{three lifted reps} ·10000 ≥ 10005 ·3·10^12 V_i,
where u=1 when the common endpoint is on shore2 and 0 otherwise. Pairing then gives the same weighted subeigenvalue inequality for the other shore exactly. This checks all 354294 unit states, with no approximation in the inequalities. The sum of representative weights is 632454804291281031842 and max 31722681612009271296; sum/(3q max)>0.000037. The actual Haar mean-to-max ratio of full weights is even larger by factor 1+2^-s.

## Tail proof
For an actual integer/ternary root selecting this deterministic legal delay at every live state, conditional higher ternary digits are Haar-uniform, so the chosen transition has exactly the three-lift law. Kill at the zero-mod-three shore. Discount cumulative gain^s times the state weight by λ per step and stop at first gain>t. By the verified inequality the stopped weighted process has expectation at least its initial value. On unhit paths its discounted weight is bounded by λ^-n t^s max H→0. Overshoot of a single odd block is at most 3/2. Averaging over the original root gives
    π(G>t) ≥ 0.000037·((3/2)t)^(-2.04), t≥1.
The upper bound t^-2 remains distinct. Applying the previously certified 28/13 unit shell transport gives excluded absolute Haar mass >10^-7 μ(B)^1.733 on any unit depth-k ball B. The weaker constants than Euler's shorter policy are offset by the sharper exponent at large t.

## Exact certificate generator and verification
```js
const run=function run(k,s,iters=300){let p=3**k,q=p/3,Y=new Int32Array(q),idx=new Int32Array(p),y=1;for(let j=0;j<q;j++){Y[j]=y;idx[y]=j;y=4*y%p}let L=new Int32Array(q),R=new Int32Array(q),S=new Int32Array(q),F=new Uint8Array(q);
for(let j=0;j<q;j++){let z=(Y[j]-1)/3;if(z%3===0)continue;F[j]=z%3;let a=[z,z+q,z+2*q].map(w=>idx[w%3===1?w:(w+(w&1)*p)/2]);L[j]=a[0];R[j]=a[1];S[j]=a[2]}
let V=new Float64Array(q).fill(1),W=new Float64Array(q),A=new Float64Array(q),P=new Int32Array(q),c=4**(-s),f=3**s,h=2**s,min=0,max=0;
for(let t=0;t<iters;t++){for(let j=0;j<q;j++)A[j]=F[j]?f*(F[j]===2?h:1)*(V[L[j]]+V[R[j]]+V[S[j]])/3:0;let best=0,mark=-1;for(let j=q-1;j>=0;j--){if(A[j]>=c*best){best=A[j];mark=j}else best*=c;}best*=c;mark+=q;min=Infinity;max=0;for(let i=q-1;i>=0;i--){W[i]=best;P[i]=mark-i;if(best/V[i]<min)min=best/V[i];if(best/V[i]>max)max=best/V[i];if(A[i]>=best){best=c*A[i];mark=i}else best*=c;}let z=W[0];for(let i=0;i<q;i++)W[i]/=z;[V,W]=[W,V];}
let vmin=Infinity,vmax=0,amax=0;for(let i=0;i<q;i++){vmin=Math.min(vmin,V[i]);vmax=Math.max(vmax,V[i]);amax=Math.max(amax,2*P[i]);}return {k,s,min,max,vmin,vmax,amax,policy:Array.from(P),weights:Array.from(V)}
};
const a=run(12,2.04,500),{k,s,weights,policy}=a,p=3**k,q=p/3;
const Y=new Int32Array(q),idx=new Int32Array(p);let y=1;
for(let j=0;j<q;j++){Y[j]=y;idx[y]=j;y=4*y%p}
const V=weights.map(v=>BigInt(Math.round(v*1e13))),D=10n**12n;
const K=Array.from({length:13},(_,d)=>{let num=D**25n*3n**51n,den=2n**BigInt(51*d),lo=0n,hi=D*16n;
while(lo+1n<hi){let z=(lo+hi)>>1n;if(z**25n*den<=num)lo=z;else hi=z}
if(lo**25n*den>num)throw Error("lower factor");
return lo;});
let max=0n,sum=0n,maxa=0;
for(let i=0;i<q;i++){
 let v=V[i];if(v<=0n)throw Error("positive");
 sum+=v;if(v>max)max=v;
 let d=policy[i],j=(i+d)%q,z=(Y[j]-1)/3;
 if(z%3===0||d<1)throw Error("illegal");
 let a0=2*d,adj=a0-(z%3===2?1:0);maxa=Math.max(maxa,a0);
 let vv=0n;for(let h=0;h<3;h++){let w=z+h*q;vv+=V[idx[w%3===1?w:(w+(w&1)*p)/2]];}
 if(10000n*K[adj]*vv<10005n*3n*D*v)throw Error("weight "+i);
}
if(sum*1000000n<=37n*3n*BigInt(q)*max)throw Error("constant");
console.log(maxa,String(sum),String(max));
```
This full exact verifier, rather than convergence of the floating iteration, certifies the inequality. Further digits could reduce s, but neither the observed finite trend nor this construction proves the limiting exponent is 2. 
