# One return arc makes the marked second moment an exponential code

For every $t\ge1$ there exist $2^t$ **strong** tournaments on $11t+2$ sites with identical named scores, adjacency characteristic polynomial and all ordinary ordered path-cover counts, but pairwise distinct one-exit square sums V. Thus at common sparse reversal bias $p\sim c e^{-m}$ all have the very same first moment at every m but pairwise distinct leading second-moment constants (first fix t and then let m grow). Unlike the [regular arithmetic progression](https://github.com/eliottcassidy2000/each-problem/commit/754b4849346ec4646429ab678f4945fe09af3cf7), the ambient boards need not be regular.

Make Q an ordered sum of t copies of the eleven-site low/high modules of that proof. Close it by $Q\to x\to y\to Q$ with singletons x,y. This is strong, and the assertions other than distinctness follow from the module argument there. In particular the modules retain internal regularity and all have the same external treatment at their given slot.

Write $E_j(u)$ for a spanning ordered j-path cover whose first path ends at u, counted with multiplicity, and $A=E_1+E_2$. Define
$$
 B=E_1+2E_2+E_3.
$$
This counts three labelled path slots, the first nonempty ending at u and the two others optionally empty. For $u\in Q$ we have the exact identity
$$
 A_{\rm closed}(u)=2 A_Q(u)-E_{1,Q}(u)+2B_Q(u).
$$

To see it, use two global slots, first ending at u, second optional. If $x\to y$ is unused then x must end the second slot, and y starts either slot. Starting the second slot with y requires a nonempty intervening Q path before x; this removes exactly $E_{1,Q}$. If the arc is used, it splits either path into two Q segments with no further joining restriction. There are three Q slots and the one ending at u is mandatory, giving the last term. This last use of the actual return edge is why plain multiplication of the two-path statistics would fail.

For the common module let $h=p_1=92597$, $C=2p_1+p_2=1757620$, $D=3p_1+3p_2+p_3=17196855$. These count covers by respectively one, two and three labelled slots with empties allowed. On a mark in slot i of the ordered sum ($1\le i\le t$), use the local E,A,B. Slots before i can use every path, while those after i cannot use the marked path. Hence
$$
 A_{\rm closed}(u)=
 2C^{i-1}h^{t-i} A(u) -
 {\bf1}_{i=t}h^{t-1} E_1(u)+
 2D^{i-1}C^{t-i} B(u).
$$
Call the resulting row of three coefficients in the E basis $c_i$. Componentwise $c_{i+1}\ge 9 c_i$: indeed $C/h>18$, $D/C>9$, and even after subtracting $h^{t-1}$ at the final slot the first A coefficient retains at least half its value. The transition statement is vacuous at $t=1$.

Switching i adds $w_i=c_i\Delta G c_i^t>0$ to V, with the same local Gram difference as in the linked certificate (take the first three rows and columns). No other mark changes. All entries are nonnegative, so $w_{i+1}\ge81w_i$. Consequently a later weight exceeds the sum of all earlier ones and the full bit string is recovered greedily from V minus its common baseline. It is **not** recovered from the ordinary Hamilton count, which is constant here.

Independent check of the return identity on all 5,405 marked labelled inputs of sizes 1 to 5:

```js
function profile(B) {
 let n=B.length, N=1<<n,h=Array(N).fill(0),end=Array.from({length:N},()=>Array(n).fill(0));h[0]=1;
 for(let V=1;V<N;V++)for(let i=0;i<n;i++)if(V>>i&1){
 let W=V^(1<<i),a=W?0:1;for(let j=0;j<n;j++)if(B[j]>>i&1)a+=end[W][j];
 h[V]+=a;end[V][i]=a
 }
 let X=[],p=Array(N).fill(0);p[0]=1;
 for(let j=1;j<=n;j++){
 let e=Array(n).fill(0),z=Array(N).fill(0)
 for(let V=1;V<N;V++)for(let U=V;U;U=(U-1)&V){let r=p[V^U];if(!r)continue;z[V]+=h[U]*r;if(V==N-1)for(let i=0;i<n;i++)e[i]+=end[U][i]*r}
 X.push(e);p=z;
 }
 return X;
}
function check(B){
 let n=B.length,XX=profile(B),sum=v=>v.reduce((s,x)=>s+x,0)
 let P=[...B.map(x=>x|(1<<n)),1<<(n+1),(1<<n)-1],Y=profile(P)
 for(let i=0;i<n;i++)if(Y[0][i]+Y[1][i]!=3*XX[0][i]+6*(XX[1]?.[i]??0)+2*(XX[2]?.[i]??0))throw Error('bad')
}
let N=0;for(let n=1;n<=5;++n)for(let z=0;z<2**(n*(n-1)/2);z++){
 let B=Array(n).fill(0),l=0;
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)
  if(z>>l++&1)B[i]|=1<<j;else B[j]|=1<<i
 check(B);N+=n
}
console.log(N)
```
