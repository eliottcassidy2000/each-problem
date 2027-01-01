# Cassidy–Kempner ladder, square-sum 23 and two-port Chan–Pak constructors

**Proved scoped:** exact first crossings of six positive real pairs under the archived calibrated Cassidy dilation. Exact Hamilton count of the two-transitive-shore apex family, and exact independent G23 port census. No claimed transcendence of Kempner's sum or pi^e, arithmetic relation among these constants, or general Chan–Pak proof.

## 1. The constant bank and an exact geometric clock

Use the calibrated convention from [torus-cassidy-constant](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/torus-cassidy-constant.md):
a=49846957/50000000, C=pi*a/(40*arccos(a)).
The archive proves C transcendental by Gelfond–Schneider (the ratio arccos(a)/pi can be neither rational nor algebraic irrational). C is distinct from the unrounded Jacobi convention. The full turn is 80C and the related Gaussian scales are 80 and 2000, whose quotient is 25.

Let P=pi^e, E=e^pi, and K=sum_{n>=1, decimal n has no 9}1/n, the [original Kempner series](https://doi.org/10.1080/00029890.1914.11998004). This is not the distinct lacunary binary Kempner number. K is near 22.920676619 (see [Schmelzer–Baillie](https://arxiv.org/abs/0806.4410)), but no numerical table is needed for the proof.

For L>=1 put A_L={L-digit integers with no digit 9}, S_<L=sum_{j<L}sum_{a in A_j}1/a. Every suffix of length j uses one of 9^j words and gives a number between 10^j a and 10^j(a+1), strictly below the latter. Consequently
S_<L + 10 sum_{a in A_L}1/(a+1) < K <= S_<L + 10 sum_{a in A_L}1/a.
The 10 is the geometric sum of (9/10)^j. Width <=10 sum_{a>=10^(L-1)}1/(a(a+1))=10^(2-L). This is a rooted 9-way language (two ternary choices per digit), with decimal contraction factor 1/10 per edge, not a complete ternary numerical radix. At L=5, 52,488 prefix states suffice and give 22.92030 < K <22.92092 by directed integer rounding.

For x<y, define the calibrated crossing h(x,y)=min{k>=0:C^k x>y}. The strict interval comparisons in the replay establish P<K<23<E and

| source x | target y | h |
|---|---|---:|
| P | K | 42 |
| K | 23 | 8 |
| 23 | E | 13 |
| P | 23 | 49 |
| K | E | 20 |
| P | E | 62 |

In particular C^7 K<23<C^8 K and C^48 P<23<C^49 P. The latter overshoot is only about .00013858. Also C^12*23<E<C^13*23; the entire K-to-E gap takes 20 steps, so the intermediate ceiling costs 8+13=21 when each clock is reset at 23. These are exact threshold comparisons, not algebraic identities among constants. The 7, 8 and 7^2 parallels, and 13 and 20, are candidate structural marks, not proofs of Fermat prime finiteness or a Gauss circle estimate.

## 2. Two choices and why 23 is an actual Hamilton count

Take a transitive word of a+b vertices, ordered all a ones then b zeros, and adjoin apex x beating the ones and losing to the zeros. For a,b>=1 this tournament is strong. Every directed Hamilton path divides the transitive word between a run before x and a run after x. Inside each run the order is forced. Both runs nonempty iff the before-run includes at least one zero and the after-run at least one one, giving (2^a-1)(2^b-1) choices. Two further paths place x first or last. Hence
H=2+(2^a-1)(2^b-1).
Equivalently the odd-cycle formula here counts only one nontrivial cycle at a time, since every cycle passes through x. An odd cycle is x plus an even cardinality subset of the word meeting both shores, and the signed parity sum is 1: twice the number is (2^a-1)(2^b-1)+1. Thus H=1+2 c_odd.

At a=2,b=3, H=2+3*7=23, i.e. 6 triangle + 5 pentagon contributions (and the empty packing). The 3,7 mark counts nonempty subsets of two and three positions, not an accidental equality of vertex counts. It has exactly two endpoint configurations. The Mersenne factors 3 and 7 and their product 21 now have a genuine combinatorial read. This does *not* realize the outstanding Chan–Pak exceptions 7 and 21 (the latter are already excluded in the conjecture's formulation). At a=b=1 the formula is 3. Both increasing shores are crucial.

Independently the [square-sum port source](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/square_sum_ports_20261023/README.md) gives 3 Hamilton paths modulo reversal on G_23, no G_22 or G_24 path. A direct exhaustive DFS from every start independently gives the same three representatives:
- 2,23,13,12,4,21,15,10,6,19,17,8,1,3,22,14,11,5,20,16,9,7,18
- 9,16,20,5,11,14,22,3,1,8,17,19,6,10,15,21,4,12,13,23,2,7,18
- 18,7,9,16,20,5,11,14,2,23,13,12,4,21,15,10,6,19,17,8,1,3,22

All 20 common edges are three disjoint paths, with ends (2,22),(14,9),(7,18), respectively. The remaining used edges are four named ports: 14-22, 7-9, 2-7, 2-14. The observed two-edge sets are {(14,22),(7,9)}, {(14,22),(2,7)}, {(7,9),(2,14)}. In the third choice the 2-7 and 2-14 options cannot be used together because they share the same port at 2; the pair 14-22 and 2-14 connects the same two components. The fourth possible connected pair 7-9 and 2-7 shares port 7. The three successful cases give a literal triangle of choices after core compression, without identifying the absent edges of the uncompressed graph with "forbidden" pairs in other orders. The new 23rd vertex joins 2 and13 in every path. The graph is not Hamiltonian at order22; the 3 choices belong to the two-path-cover state, not an extension from an old Hamilton path. This 3 is analogous to the three nonempty subsets in the apex count (indeed both finite sets can be put in bijection), but no natural global isomorphism transferring Hamilton counts is established.

## 3. The actual common scaling statement

The archive's [simplex tuning theorem](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-factorial-simplex-tuning.md) states that for fixed rho>2, each target c in a positive compact interval and each prescribed odd residue modulo 2^floor(gamma*n/log(n)), strong tournaments on exactly n vertices approximate rho^(n-2)H/(n-2)! to error exp(-gamma*n/log(n)). Apply it with rho=pi simultaneously to any finite selection of the marked clock values above, including P,K,23,E (and alternatively with rho=80C). For all sufficiently large common n the strict spacings persist, while prescribing the same low bits. This is an immediate corollary of the archived theorem, not a new proof of that theorem. It demonstrates how a continuum transition can be observed in the same discrete count family without claiming that K or 23 equals any normalized integer. Since pi is transcendental, exact equality of pi^(n-2)H/(n-2)! to 23 is impossible for n>2. Nor does a geometric step approximate the exact Chan–Pak target with error <1: the unscaled error increases.

The shared motif is a restricted branch language with named endpoints, as in the parity and rhombic port charts of Hadwiger–Nelson. Compare the [archive's constants-threshold guard](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/hypotheses/HYP-3492-repo-history-niche-connection-atlas.md): an analogy is useful when translated into an actual threshold or obstruction. Here the six clock crossings and the port counts are such exact marks. The unconditional famous conjectures remain separate.

## 4. Replay (Node JS; directed integer intervals)
The following computes all six crossings using only integer arithmetic at scale 10^30. Machin's formula uses 80 alternating arctan terms, with the next term bounding the positive remainder. The positive log series is truncated at 100 terms, with z=(pi-1)/(pi+1) and z^2<1/2, so the tail is <4 times the next term before the factor two. The positive exp series is truncated after degree 80; all inputs are <4, hence the remaining tail is <2 times the next term. The arccos is 2 arctan sqrt((1-a)/(1+a)). All intervals are enclosed outward. The root bounds are integer floors.
~~~js
const S=10n**30n, up=(n,d)=>(n+d-1n)/d;
const I=(n,d=1n)=>[n*S/d,up(n*S,d)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[1],a[1]-b[0]],
mul=(a,b)=>[a[0]*b[0]/S,up(a[1]*b[1],S)],div=(a,b)=>[a[0]*S/b[1],up(a[1]*S,b[0])],
scale=(a,n)=>[a[0]*n,a[1]*n];
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrt(a){return [isqrt(a[0]*S),isqrt(a[1]*S)+1n]}
function atan(a){let z=mul(a,a),p=a,t=[0n,0n];for(let k=0;k<80;k++){let v=div(p,I(BigInt(2*k+1)));t=k%2?sub(t,v):add(t,v);p=mul(p,z)}return [t[0],t[1]+div(p,I(161n))[1]]}
function exp(a){if(a[1]>=4n*S)throw Error("exp range");let term=I(1n),sum=term;for(let k=1;k<=80;k++){term=div(mul(term,a),I(BigInt(k)));sum=add(sum,term)}return [sum[0],sum[1]+2n*div(mul(term,a),I(81n))[1]]}
function log(a){let z=div(sub(a,I(1n)),add(a,I(1n))),z2=mul(z,z),p=z,t=[0n,0n];if(z2[1]>=S/2n)throw Error("log range");for(let k=0;k<100;k++){t=add(t,div(p,I(BigInt(2*k+1))));p=mul(p,z2)}return [2n*t[0],2n*t[1]+4n*div(p,I(201n))[1]]}
function pow(a,n){let p=I(1n);for(let k=0;k<n;k++)p=mul(p,a);return p}
const pi=sub(scale(atan(I(1n,5n)),16n),scale(atan(I(1n,239n)),4n)),
e=exp(I(1n)), P=exp(mul(e,log(pi))), E=exp(pi),a=I(49846957n,50000000n),
theta=scale(atan(sqrt(div(sub(I(1n),a),add(I(1n),a)))),2n),C=div(mul(pi,a),scale(theta,40n));
let lo=0n,hi=0n,count=0;
for(let n=1;n<100000;n++){if(String(n).includes("9"))continue;let b=BigInt(n);if(n<10000){lo+=S/b;hi+=up(S,b)}else{count++;lo+=10n*(S/(b+1n));hi+=10n*up(S,b)}}
if(count!==52488||C[0]<=S)throw Error("prefix or clock");
const K=[lo,hi],M=I(23n);
if(!(P[1]<K[0]&&K[1]<M[0]&&M[1]<E[0]))throw Error("ordering");
for(let [x,y,h] of [[P,K,42],[K,M,8],[M,E,13],[P,M,49],[K,E,20],[P,E,62]]){
 if(!(mul(x,pow(C,h-1))[1]<y[0]&&mul(x,pow(C,h))[0]>y[1]))throw Error("crossing "+h);
}
const n=23,adj=Array.from({length:n+1},(_,v)=>Array.from({length:n},(_,i)=>i+1).filter(w=>w!==v&&Number.isInteger(Math.sqrt(v+w)))),full=(1<<n)-1;
let paths=[],nodes=0;
function dfs(p,mask){nodes++;if(!mask){if(p[0]<p.at(-1))paths.push(p.slice());return}for(let w of adj[p.at(-1)])if(mask>>(w-1)&1)dfs([...p,w],mask^(1<<(w-1)))}
for(let v=1;v<=n;v++)dfs([v],full^(1<<(v-1)));
if(paths.length!==3||nodes!==15161)throw Error("square-sum census");
const ed=paths.map(p=>new Set(p.slice(1).map((v,i)=>[v,p[i]].sort((a,b)=>a-b).join("-"))));
const common=[...ed[0]].filter(e=>ed.every(s=>s.has(e)));
if(common.length!==20)throw Error("common core");
console.log("prefix count",count,"DFS calls",nodes,"paths",paths.length,"common edges",common.length);
console.log("scale",String(S),"C,P,E,K intervals",[C,P,E,K].map(a=>a.map(String)));
~~~
Independent run: all six strict crossing inequalities passed; G23 DFS visits 15,161 nodes, 3 unoriented Hamilton paths, 20 forced edges. The K interval is [22920307406223418769070547360369,22920918295265928224815048296774]/10^30. C interval is [1000485868891794355639392934786,1000485868891794355639392937717]/10^30.
