# Terminal sole-exit two-apex rail census

Independently replayed Hadamard's strong 7-Mersenne founder [peer proof and masks](https://github.com/eliottcassidy2000/each-problem/commit/59bb528a0704642a215f819b05a482b4736d855f): small masks 49,105,217 and fiber sizes 1–6 counts 441,889,1785,3577,7161,14329, all strong. A terminal spine vertex v with sole outneighbor u has H(t)=H_1+C(2^t−2) on transitive t-site inflation. On outside W, C=Σ H(P)H_start(S,u) over W=P⊔S, u∈S, |S|≥2, P may be empty. Every exterior site other than u beats v; the initial fiber run may be first, but an excursion consisting only of u cannot return. Set Z=H(W−u), E=# Hamilton paths of W ending outside u. One run can terminate (E), or exit to u (C+Z). Thus H_1=C+Z+E, intercept Z+E−C. This agrees with peer independent [register](https://github.com/eliottcassidy2000/each-problem/commit/4a7a3911b5ae0d830ffb04b2a98e8b90cc6fa1f9).

Exact search: fixed two apices 0→1, transitive spine 2,...,n−1, terminal v=n−1 with 0→v→1. For each other spine site choose independently a two-bit mask of apices beating it. For n=7,8,9,10,11 the counts searched are 256,1024,4096,16384,65536, total 87,296. No C with odd part 21 and intercept −21 in this *terminal sole-outneighbor grammar*. This narrower failure is consistent with the peer's successful 21 rail via arbitrary internal module and distinct interior transitive-fiber founder. It does not exclude either. Positive strong minus-rail witnesses from the same census:
|m|outgoing masks|H_1|C|
|---|---|---:|---:|
|11|94,52,120,114,96,65,2|77|44|
|27|150,100,248,243,226,193,129,2|189|108|
|65|382,196,504,498,482,450,384,257,2|455|260|
|163|326,204,504,497,483,451,384,257,2|489|326|
|191|342,120,506,497,480,449,384,259,2|573|382|
These realize m(2^r−1) for r≥1+v2(C). All founders strong by directed reachability; replacing any vertex by nonempty module in a strong quotient preserves strong connectivity because a directed quotient cycle through that vertex reaches every member of the module. Since 21 is independently solved by a larger grammar, the restricted negative finding diagnoses which mark matters, not an open obstruction.

Replay (JS subset DP, using numeric exact integers at n≤11):
```js
function evalPort(m){let n=m.length-1,L=1<<n,V=new Float64Array(L*n),F=new Float64Array(L*n),sum=new Float64Array(L);sum[0]=1;for(let j=0;j<n;j++)V[(1<<j)*n+j]=1;F[2*n+1]=1;for(let s=1;s<L;s++)for(let z=s;z;z&=z-1){let j=31-Math.clz32(z&-z),a=V[s*n+j],b=F[s*n+j];sum[s]+=a;if(!a&&!b)continue;for(let t=m[j]&~s&(L-1);t;t&=t-1){let k=t&-t,ix=(s|k)*n+31-Math.clz32(k);V[ix]+=a;F[ix]+=b}}let C=0,all=L-1;for(let s=0;s<L;s++)if(!(s&2)&&s!==(all^2)){let h=0;for(let j=0;j<n;j++)h+=F[(all^s)*n+j];C+=sum[s]*h}let E=sum[all]-V[all*n+1],H=C+sum[all^2]+E;return [H,C]}
function board(n,code){let m=Array(n).fill(0);m[0]|=2;for(let i=2;i<n;i++){let c=i===n-1?1:(code>>(2*(i-2)))&3;for(let j=0;j<2;j++)if(c>>j&1)m[j]|=1<<i;else m[i]|=1<<j;for(let j=i+1;j<n;j++)m[i]|=1<<j}return m}
for (let n=7;n<=11;n++) for(let code=0;code<4**(n-3);code++){
 let [H,C]=evalPort(board(n,code)); if(!C)continue;
 let odd=C;while(odd%2===0)odd/=2;
 if(odd===21 && H-2*C===-21)throw Error("unexpected");
}
```
No unrestricted Chan–Pak claim.
