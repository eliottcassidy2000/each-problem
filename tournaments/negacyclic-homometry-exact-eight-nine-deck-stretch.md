# Antipodal stretch: the whole eight-deck ties and the entire nine-deck difference scales as t⁵

Take any two sign words of length m with equal negacyclic autocorrelations: extend by $s_{i+m}=-s_i$ and compare $\sum_{i=0}^{m-1}s_i s_{i+h}$ at every h. On the $2m$-cycle orient all distances below m forward. Orient $i\to i+m$ for the plus sign, reverse otherwise. Stretch a word by repeating each individual letter $t\ge1$ times consecutively. This gives a new balanced round board on $2mt$ sites, **not** a module substitution.

For any statistic f of an unlabelled k-card, write $\Delta_k(f;t)$ for the difference between its two sums over induced k-subsets after stretching.

* For every $k\le8$, $\Delta_k(f;t)=0$.
* For $k=9$, $\Delta_9(f;t)=t^5\Delta_9(f;1)$. This holds for every individual isomorphism bin, not merely for particular cycle counts.
* For the [order-24 pair with masks 20,66](https://github.com/eliottcassidy2000/each-problem/commit/867ac566627460eef469fa045e2d2cab3979ec4c), the first differing H histogram has exactly the eight nonzero differences there multiplied by $t^5$. In particular $\Delta_9(H;t)=0$, $\Delta_9(H^2;t)=227712t^5$, and **$\Delta_{10}(H;t)=528t^5$**. Thus the first differing card size is nine for every stretch, but the total Hamilton-path count on all cards of a given size first separates at ten. No extrapolation of the full growing-board Hamilton gap.

## Proof

A column consists of antipodal labels, called lower and upper. Between distinct columns the earlier column points to the later on equal sides, with direction reversed on opposite sides. Thus only selecting both sites of a column sees its bit. By multilinear expansion on the sign cube a k-card sum has degree at most $\lfloor k/2\rfloor$. It is invariant under the one-place signed rotation (the crossing letter changes sign) and therefore even by the half-turn. Every invariant quadratic is a linear combination of negacyclic autocorrelations: average each monomial over the rotation. These observations also apply **after substituting the repeated bits** as polynomials of the m original signs, since one original rotation becomes t small rotations. Constant and quadratic terms cannot distinguish the pair.

Through size eleven the only possible distinction is quartic. At four selected distinct marked columns the coefficient depends on how many other selected columns occur before, between and after them, not on their numerical indices. At size eight the marked pairs exhaust the card. Its top coefficient is zero: recutting the ordered four columns just after the first exchanges the sides on that pair, preserving the board but negating the four-sign product. Equivalently use signed rotation of the four-column board itself. This proves the first assertion.

At size nine there is one singleton, summed over both sides. Write $g_0,\ldots,g_4$ for the numbers of free columns in the five gaps of the four marks (including before and after). The quartic coefficient is
$$
 c_f(g_0-g_1+g_2-g_3+g_4).
$$
Indeed the singleton placement in any fixed gap gives a constant coefficient per column. Moving the cut past a marked column flips exactly one marked bit, so consecutive placements have opposite coefficients. Moving past the singleton exchanges its two summed choices without cost. This argument only uses cyclic relabelling on the selected columns and the cross-column rule above.

When substituting repeated signs, quadruples hitting a common original column reduce to degree at most two. The surviving coefficient on four distinct original columns is a sum over $t^4$ choices of their offsets. For each internal gap the mean stretched length is $t g_i+(t-1)$, and for the two external gaps it is $t g_i+(t-1)/2$. The corrections in the alternating sum cancel: $1/2-1+1-1+1/2=0$. This gives exactly $t^5$. All collapsed degree-two terms are included in the invariant quadratic already discarded. This proves the whole nine-deck law.

## Ten-card calculation

For k=10 the two spare sites are either a single unmarked pair or two singletons. Hence the four-mark coefficient is of degree at most two in the five gap lengths, with terms $g_i,\binom{g_i}{2},g_i g_j$. Summing over the four offsets shows degree at most six in t: the gaps are affine in t and the offsets, and summing an offset monomial of degree d costs at most degree $4+d$. Lower Walsh degrees disappear as above. Therefore seven positive evaluations determine the polynomial.

Here is a small independent JavaScript calculation. For each layout compute H by last-vertex recursion. Average over the extra pair's sign if present, but **sum** over the sides of a singleton. Multiply by the four-mark sign and divide by 16 for the Walsh coefficient. Terms of orders zero and two cancel since the stretched autocorrelation at shift $ht+r$ is $(t-r)R_h+rR_{h+1}$ for $0\le r<t$; the original two R arrays are both (12,2,4,2,0,2,0,−2,0,−2,−4,−2). The arithmetic is integral after clearing powers of two; even the local H² test is safe by $64(9!)^2<2^{53}$.

~~~js
const gaps = (k,SQ=false)=>{
function get(free){ // -1/-2 singleton, -3 neutral pair, +1..4 marked
let v=0;for(let s=0;s<(1<<(4+free.filter(x=>x<0).length));s++){
let L=[],p=4,sgn=1;
for(let j=0;j<free.length;j++){
let a=free[j],u=a>0?a-1:p++;let b=s>>u&1;
if(a>0&&!b)sgn*=-1;
if(a>0||a===-3)L.push([j,0,b],[j,1,b]);else L.push([j,b,b])
}
let pred=L.map(([j,h,b])=>L.reduce((m,[i,g],u)=>m|((j===i?g!==h&&g!==b:(g===h)===(i<j))?1<<u:0),0));
let d=new Int32Array((1<<k)*k),H=0;
for(let M=1;M<1<<k;M++){H=0;for(let bits=M;bits;bits&=bits-1){
let i=31-Math.clz32(bits&-bits),a=M^(1<<i),w=+(a===0);for(let z=pred[i]&a;z;z&=z-1)w+=d[a*k+31-Math.clz32(z&-z)];d[M*k+i]=w;H+=w}}
v+=sgn*(SQ?H*H:H)
}return v/(free.includes(-3)?2:1)}
let C=[],V=[];for(let i=0;i<5;i++){
let a=[1,2,3,4];a.splice(i,0,k===10?-3:-1);C.push(get(a));V.push([]);
if(k===10)for(let j=i;j<5;j++){let b=[1,2,3,4];b.splice(j,0,-1);b.splice(i,0,-1);V[i][j]=get(b)}
}
let values=[];for(let t=1;t<=7;t++){
let sum=0,m=12*t;
for(let a=0;a<m;a++)for(let b=a+1;b<m;b++)for(let c=b+1;c<m;c++)for(let d=c+1;d<m;d++){
let mult=1;for(let i of [a,b,c,d])mult*=((20^66)>>Math.floor(i/t)&1)?-1:1;if(mult===1)continue;
let sign=1;for(let i of [a,b,c,d])if((20>>Math.floor(i/t)&1)===0)sign*=-1;
let g=[a,b-1-a,c-1-b,d-1-c,m-1-d];let z=0;for(let i=0;i<5;i++){
 z+=C[i]*g[i];if(k==10)for(let j=i;j<5;j++)z+=V[i][j]*(i==j?g[i]*(g[i]-1)/2:g[i]*g[j]);
}
sum+=2*sign*z;if(!Number.isSafeInteger(sum))throw Error('large')}
values.push(sum/16)
}return {C,V,values}};
console.log(gaps(10).values); // 528,16896,128304,540672,1650000,4105728,8874096
console.log(gaps(9,true).values); // 227712,7286784,55334016,233177088,711600000,1770688512,3827155584
~~~

For comparison the scaled ten-card pair coefficients are (24,−24,24,−24,24). The two-singleton diagonal entries are (96,−96,96,−96,96), with only (0,2),(0,4),(1,3),(2,4) nonzero above the diagonal, respectively −32,96,32,−32. The seven H differences equal 528 times the fifth powers, proving the pair-specific assertion for all t.
