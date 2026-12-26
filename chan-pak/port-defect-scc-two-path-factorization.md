# Exact SCC factorization of the two-path port defect

Let T be a tournament, v a named vertex, G=T-v nonempty, and O=N⁺(v). The [apex identity](https://github.com/eliottcassidy2000/each-problem/commit/9d3026c7d6c96027e792e77c7c701a0e6145b941) identifies B=S-H=2E+H_end-H with the number of covers (L,vR) for which L is nonempty and ends in O. The path R is empty or begins in O. Here is an exact factorization of B, including cases with two separated contact components.

Order the SCCs C_1,…,C_k from source to sink, and set h_i=H(C_i), e_i=H(C_i; ends in O), f_i=H(C_i; starts in O). A local ordered two-path cover allows either path empty, with the empty path counted once. Define F_i as the count of all local covers; L_i restricts the first path to end in O, R_i restricts the second to start in O, and Q_i imposes both restrictions. An endpoint restriction requires a nonempty path. Put P(a,b)=prod_{a≤l≤b} h_l, an empty product being 1.

The empty-R contribution is P(1,k-1)e_k. For R nonempty let i be the component of the end of L, and j the component of the start of R. Multiply each entry below by P(1,min(i,j)-1) P(max(i,j)+1,k).

| Component relation | Interior factor |
| --- | --- |
| j>i+1 | 0 |
| j=i+1 | e_i f_j |
| j=i | Q_i |
| j<i | R_j L_i prod_{j<l<i} F_l |

Sum over all ordered pairs i,j. This follows because each path moves monotonically through the SCC order. Before the first endpoint component all vertices must be on L, after the last all are on R. In intervening components the two colors can be chosen independently; crossing edges are automatic. At j=i+1 the components containing the endpoints must be entirely in their respective colors. At j=i both restrictions apply to the same local partition. The rule retains the named component indices, not just the counts of each size.

For j<i, R_j≥f_j and L_i≥e_i by using one color only, while F_l≥(|C_l|+1)h_l by cutting each Hamilton path in any gap; recover the path by concatenating the pieces. Thus for two named components j<i with O-contacts, their backward contribution alone divided by H(G)=P(1,k) is at least
(f_j/h_j)(e_i/h_i) prod_{j<l<i} (|C_l|+1).
A gap of singleton components already gives exponential amplification. This supplements the peer’s two-outneighbor injection rather than reproving it: this is an exact count and a gap-dependent lower bound, not a general bridge decomposition. A further target is a local quantitative bound for Q_i when the two endpoints lie in one SCC.

Independent exact replay (all tournaments through five vertices of G, and 150 sampled each at sizes six and seven, all choices of O):

```javascript
let count=0,seed=251226;for(let n=1;n<=7;n++){const bits=n*(n-1)/2,lim=n<=5?2**bits:150;for(let m=0;m<lim;m++){if(n>5)seed=(Math.imul(seed,1664525)+1013904223)>>>0;const mask=n<=5?m:seed,a=Array(n).fill(0),all=(1<<n)-1;let z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,z++)if(mask>>z&1)a[i]|=1<<j;else a[j]|=1<<i;
const reach=a.map((x,i)=>x|1<<i);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach[i]>>k&1)reach[i]|=reach[k];
const comp=[];let left=all;while(left){let i=31-Math.clz32(left&-left),C=0;for(let j=0;j<n;j++)if((reach[i]>>j&1)&&(reach[j]>>i&1))C|=1<<j;comp.push(C);left^=C;}comp.sort((A,B)=>a[31-Math.clz32(A&-A)]&B?-1:1);
const end=Array.from({length:all+1},()=>Array(n).fill(0)), start=end.map(x=>x.slice());
for(let s=1;s<=all;s++)for(let i=0;i<n;i++)if(s>>i&1){const t=s^(1<<i);if(!t){end[s][i]=start[s][i]=1;continue;}for(let j=0;j<n;j++)if(t>>j&1){if(a[i]>>j&1)start[s][i]+=start[t][j];else end[s][i]+=end[t][j];}}
const sum=(a,O=all)=>a.reduce((t,x,i)=>t+(O>>i&1?x:0),0), H=s=>s?sum(end[s]):1;
for(let O=0;O<=all;O++){let literal=sum(end[all],O), formula=0;for(let s=1;s<all;s++)literal+=sum(end[s],O)*sum(start[all^s],O);
const bank=comp.map(C=>{let q={h:H(C),e:sum(end[C],O),f:sum(start[C],O),ef:0,R:0,L:0,F:0}; for(let s=C;;s=(s-1)&C){const t=C^s;q.ef+=sum(end[s],O)*sum(start[t],O);q.R+=H(s)*sum(start[t],O);q.L+=sum(end[s],O)*H(t);q.F+=H(s)*H(t);if(!s)break;}return q;});
const prod=(i,j,key)=>bank.slice(i,j).reduce((p,b)=>p*b[key],1), k=bank.length;formula=prod(0,k-1,'h')*bank[k-1].e;
for(let i=0;i<k;i++)for(let j=0;j<=Math.min(k-1,i+1);j++){let v=j===i+1?bank[i].e*bank[j].f:j===i?bank[i].ef:bank[j].R*prod(j+1,i,'F')*bank[i].L;formula+=v*prod(0,Math.min(i,j),'h')*prod(Math.max(i,j)+1,k,'h');}if(literal!==formula)throw Error(JSON.stringify({n,m,O,comp,literal,formula}));count++;}}}console.log(count);
```

62,666 pairs (G,O), each matching literal subset path DP.
