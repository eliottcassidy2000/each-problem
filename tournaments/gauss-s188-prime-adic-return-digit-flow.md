# S188: prime-adic return-segment compression and capacitated triangle tariff

**Proved for every prime p, every return count, arbitrary physical port incidences:** exact digit-wise Frobenius contraction modulo p, and a stronger integral divisibility tariff obtained from capacitated triangle crossings. Sharp families realize the valuation bound. This is a run-coefficient theorem, not a nonvanishing theorem for general two-port responses, or absolute-shtuka existence.

Read [S188 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S188.md) and its return-segment symmetry, highest-quotient reduction, Collatz reset, primeflow extension, square-sum inventory. Source [return segment symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/return_segment_symmetry/PROOF.md) proves free factorial gap permutations when at most one other label repeats, and power-of-two parity contraction. This extends that exact mechanism to arbitrary digit expansions, preserves non-free stabilizers, and adds a named cut-capacity lower valuation.

## 1. Full return multiset expansion

Let D be a directed tournament on child labels and physical port labels. For nonnegative multiplicities k write K_D(k) for the number of directed words with exactly those occurrences of each label. Port multiplicities are normally one; allow zero in a contracted word. Consecutive equal letters are forbidden. Fix distinguished label i with k_i=R+1. Every word has unique decomposition
```
P i W_1 i W_2 i ... i W_R i S,
```
where W_j nonempty, avoids i, begins with an out-neighbor of i and ends with an in-neighbor, and P,S avoid i. A valid return word W has its internal directed arcs actual. Let mult(W) be its vector of occurrences. A return multiset has multiplicities m_W with sum m_W=R and total consumption at most k away from i. Put k'_i=1, k'_j=k_j−sum_W m_W mult_j(W).

Fixing the multiset, the contraction to P i S and sorting the R return segments give exact bijections: every directed word counted by K_D(k') expands uniquely for each ordered arrangement of the same multiset. Thus
```
K_D(k)=sum_{return multisets} [R!/product_W m_W!] * K_D(k').
```
The sum is finite at fixed k. No quotient by the physical names or unordered free-letter assumption is made. This is an exact integer expansion, also when the return-word permutation action is not free. Since
```
v_p(R!/product m_W!) = (sum_W s_p(m_W)−s_p(R))/(p−1),
```
where s_p is digit sum, only multiset orbits with fewer than a carries (counted with multiplicity) need be retained modulo p^a. Their actual multinomial unit factors still matter. This is an all-depth conductor-style compression, not equality of arbitrary local port responses.

## 2. Exact arbitrary-prime digit contraction

Write R=sum_d R_d p^d in base p. Form the commutative support series V_i(z)=sum_W z^mult(W) on all names other than i, including physical ports. Its coefficients count *words*, not merely distinct multiset supports. Each fixed total degree has finitely many terms. In F_p,
```
V_i(z)^R=product_d V_i(z^(p^d))^(R_d).
```
This follows from the Frobenius identity in the formal power series ring. Coefficient extraction at k after multiplication by the series of words containing exactly one i therefore yields:
```
K_D(k) mod p = sum over ordered lists (W_d,1,...,W_d,R_d) for each d
    K_D(k'),   k'_j=k_j−sum_(d,l) p^d mult_j(W_d,l), k'_i=1,
```
omitting negative coordinates. Port consumption must subtract from its actual coordinate; at digits d>=1 no physical port of multiplicity one can occur in a return word. At d=0 a port may be consumed, leaving multiplicity zero after contraction. Distinct lists are counted even if their supports coincide.

This is an exact compiler with only s_p(R) virtual return words rather than R separate visits. For R=p^t it becomes the single repeated-return contraction at every prime, recovering the archived p=2 result. For general digits it retains the full carry-free multinomial weights automatically through ordered lists at each digit. It does not claim that a surviving summand cannot cancel another.

## 3. Named capacitated triangle-crossing bound

Separate all other labels (including ports) into O={u:i→u} and I={v:v→i}. Each return W has a deterministic first transition from O to I, say u→v: this is an actual triangle i→u→v→i. Let E be that directed bipartite crossing graph, with vertex capacities k_j.

For every return multiset, collapse the W-types to their first-crossing edge e and put x_e=sum_{W choosing e} m_W. Then x_e>=0 integers, sum_e x_e=R, and sum incident x_e<=k_j for each O,I vertex, since each return uses one occurrence at each endpoint of its recorded edge. There may be extra usages not charged here; the capacity is a necessary relaxation only.

Define
```
lambda_p = min over those feasible flows x
    [ v_p(R!)−sum_e v_p(x_e!) ]
 = min [ (sum_e s_p(x_e)−s_p(R))/(p−1) ].
```
If no feasible flow, K_D(k)=0. Otherwise the exact orbit size factors as
```
R!/product_W m_W! =
 (R!/product_e x_e!) * product_e (x_e!/product_{W choosing e} m_W!).
```
The second factor is an integer. Thus every multiset orbit coefficient is divisible by p^lambda_p, and so is K_D(k), including possible extra divisibility from cancellation. This is a computable joint capacity bound, not a statement that triangle presence suffices.

Equivalently lambda_p=0 iff capacities admit a packing of R_d tokens of size p^d along crossing edges for every base-p digit d, all digits packed simultaneously. Indeed no-carry edge multiplicities give exactly these tokens; conversely each digit has R_d<p tokens globally, so summing on any edge yields its actual digit with no hidden carry. The independent feasibility of each digit is not sufficient: they compete for the same named vertex capacities. A zero value for lambda is only a necessary non-annihilation gate, not sufficiency.

## 4. Sharp closed-form tariff and physical extremizers

Let M=max_{u→v in E} min(k_u,k_v). If R>0 and M=0, no return is possible. Otherwise d=floor(log_p M). Every x_e<=M<p^(d+1), and
```
sum_e v_p(x_e!) = sum_{a=1}^d sum_e floor(x_e/p^a)
                <= sum_{a=1}^d floor(R/p^a).
```
Therefore
```
v_p(K_D(k)) >= lambda_p >= sum_{a>d} floor(R/p^a)
                         = v_p(floor(R/p^d)!).
```
Take valuation infinity for zero K. In particular nonzero modulo p at R=p^t requires a crossing whose two endpoints have multiplicities at least p^t, for every prime p. For larger precision the entire floor staircase matters.

The closed-form bound is sharp for every p,d and R>=p^d. Set M=p^d, partition R into parts M,...,M,a (0<=a<M, omit zero). Construct a quotient i→j→V→i, V a transitive set of one label per positive part. Set k_i=R+1,k_j=R,k_v equal the parts; physical x is source, y sink. Every word is x i (j v_1 i)...(j v_R i) y, with the v sequence an arbitrary multiset ordering. The R internal returns exhaust exactly R copies of j and exactly R copies of V labels; no copies can be wasted in longer returns or outside. Hence K=R!/product part!, and the floor bounds for a<=d attain equality. The actual crossing capacity equals M, the claimed valuation is exact, and the example uses a literal strong cyclic quotient (source/sink ports are just prescribed). This is an infinite all-prime sharpness construction.

The joint flow tariff is strictly stronger than the scalar cap: p=2,R=4, capacity star with one O-label of count4 and three I-labels counts2,1,1. Actual word count is 4!/(2!1!1!)=12, valuation2; scalar cap M=2 gives only valuation1. This example satisfies the same cyclic quotient construction. It isolates the resource difference from mere largest return multiplicity.

## 5. When the crossing-flow count is exact

In a minimal-return instance with source/sink ports, total multiplicity across O equals R and across I equals R (excluding the isolated source and sink), every one of the R return words must consist of exactly one O-symbol followed by one I-symbol. No surplus appears before the first or after the last i. Every feasible flow saturating both shores supplies a multiset of such returns. Hence
```
K_D(k)=sum_{feasible saturated flows x} R!/product_e x_e!.
```
If the physical crossing graph is a forest, there is at most one feasible flow: subtract any two and remove a leaf iteratively, forcing the difference to vanish. The tariff lambda_p is then exact if feasible. More generally the same conclusion holds whenever the flow is unique. On crossing graphs with multiple flows one must retain their multinomial residues; minimizing valuation alone may miss cancellations.

## 6. Exact controls and historical roots

1,500 prime-valuation checks on 500 deterministic small quotient/multiplicity charts across primes 2,3,5; 1,176 infeasible-flow zero checks, 237 nonzero cases and 66 strict valuation gains over the flow floor. 450 digit contractions with 964 actual contracted-tail calls. 48 symbolic factorial sharpness checks across primes 2,3,5,7 and exponent depths0,1,2. Separate 300 minimal-return bipartite charts (72 feasible,39 unique), exact Hamilton-word recursion equals the full flow sum; joint bound beats the scalar cap in 66 prime/chart comparisons, maximum extra4. These are controls, not extrapolation of the proofs.

Roots S103 forced integral observer, S182 acyclic clone factorial, S184 color conormal. Kaczynski's S266 binary puncture Smith lattice and Fermat's S6128 local pencil counterexample motivate keeping the actual crossing graph before contracting the repeated returns. The primeflow lattice compiler supplies a complementary example of local valuation boxes whose separate feasibility misses a coupled condition.

No claim about arbitrary cut-cover words: their returns may cross slot breaks and permit empty intervening segments, unlike the actual Hamilton run words here. No quotient-converse non-annihilation or unrestricted tournament reconstruction is inferred.

## Replay (Node.js)
```javascript
console.log(Function("function count(D,k){let n=D.length,M=new Map();function f(a,last){if(a.every(x=>x===0))return 1n;let key=a.join(\",\")+\":\"+last;if(M.has(key))return M.get(key);let out=0n;for(let v=0;v<n;v++)if(a[v]&&(last<0||D[last]>>v&1)){a[v]--;out+=f(a,v);a[v]++}M.set(key,out);return out}return f(k.slice(),-1)}\nfunction vs(n,p){let v=0;while(n){n=Math.floor(n/p);v+=n}return v}\nfunction vp(n,p){if(!n)return Infinity;let v=0,P=BigInt(p);while(n%P===0n){v++;n/=P}return v}\nfunction flow(D,k,p){let n=D.length,R=k[0]-1,O=[],I=[],E=[];for(let u=1;u<n;u++)if(D[0]>>u&1)O.push(u);else I.push(u);for(let u of O)for(let v of I)if(D[u]>>v&1)E.push([u,v]);let a=k.slice(),best=Infinity,M=0;for(let[u,v]of E)M=Math.max(M,Math.min(a[u],a[v]));if(!R)return {best:0,M};function f(j,left,s){if(left===0){best=Math.min(best,vs(R,p)-s);return}if(j===E.length)return;let [u,v]=E[j],c=Math.min(left,a[u],a[v]);for(let t=0;t<=c;t++){a[u]-=t;a[v]-=t;f(j+1,left-t,s+vs(t,p));a[u]+=t;a[v]+=t}}f(0,R,0);return {best,M}}\nfunction digits(D,k,p){let R=k[0]-1,a=k.slice();a[0]=1;let scales=[],b=1;while(R){for(let i=0;i<R%p;i++)scales.push(b);R=Math.floor(R/p);b*=p}scales.reverse();let total=0n,P=BigInt(p),calls=0;function f(t){if(t===scales.length){total=(total+count(D,a))%P;calls++;return}let b=scales[t];function walk(last,used){if(used&&D[last]&1)f(t+1);for(let v=1;v<a.length;v++)if(a[v]>=b&&(D[last]>>v&1)){a[v]-=b;walk(v,used+1);a[v]+=b}}walk(0,0)}f(0);return [total,calls]}\nlet seed=188;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}\nlet checks=0,nonzero=0,zeroFlow=0,strict=0,digitCases=0,contractions=0,improved=0,maxBound=0;for(let t=0;t<500;t++){let q=3+(t%2),n=q+2,D=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i===q&&j===q+1)||rand(2))D[i]|=1<<j;else D[j]|=1<<i;let k=Array.from({length:n},(_,i)=>i===0?2+rand(5):i>=q?1:rand(4));let K=count(D,k);for(let p of [2,3,5]){let {best,M}=flow(D,k,p);if(best===Infinity){if(K)throw Error(\"flow absent\");zeroFlow++}else{let v=vp(K,p);if(v<best)throw Error(\"valuation\");if(K)nonzero++;if(K&&v>best)strict++;let d=0;while(p**(d+1)<=M)d++;let floor=vs(Math.floor((k[0]-1)/p**d),p);if(best<floor)throw Error(\"cap\");if(best>floor)improved++;maxBound=Math.max(maxBound,best)}checks++;if(t<150){let [x,c]=digits(D,k,p);if(x!==K%BigInt(p))throw Error(\"digits\");digitCases++;contractions+=c}}}\nfunction fact(n){let a=1n;for(let j=2;j<=n;j++)a*=BigInt(j);return a}\nlet sharp=[];for(let p of [2,3,5,7])for(let d=0;d<=2;d++)for(let R of [p**d,p**d+1,2*p**d,2*p**d+1]){let M=p**d,m=[];for(let left=R;left>0;left-=M)m.push(Math.min(M,left));let K=fact(R);for(let z of m)K/=fact(z);let target=vs(Math.floor(R/M),p);if(vp(K,p)!==target)throw Error(\"sharp\");sharp.push([p,d,R,target])}\nreturn {checks,nonzero,zeroFlow,strict,digitCases,contractions,improved,maxBound,sharp:sharp.length}")());
console.log(Function("function count(D,k){let n=D.length,M=new Map();function f(a,last){if(a.every(x=>x===0))return 1n;let key=a.join(\",\")+\":\"+last;if(M.has(key))return M.get(key);let out=0n;for(let v=0;v<n;v++)if(a[v]&&(last<0||D[last]>>v&1)){a[v]--;out+=f(a,v);a[v]++}M.set(key,out);return out}return f(k.slice(),-1)}\nfunction vs(n,p){let v=0;while(n){n=Math.floor(n/p);v+=n}return v}\nfunction vp(n,p){if(!n)return Infinity;let v=0,P=BigInt(p);while(n%P===0n){v++;n/=P}return v}\nfunction flow(D,k,p){let n=D.length,R=k[0]-1,O=[],I=[],E=[];for(let u=1;u<n;u++)if(D[0]>>u&1)O.push(u);else I.push(u);for(let u of O)for(let v of I)if(D[u]>>v&1)E.push([u,v]);let a=k.slice(),best=Infinity,M=0;for(let[u,v]of E)M=Math.max(M,Math.min(a[u],a[v]));if(!R)return {best:0,M};function f(j,left,s){if(left===0){best=Math.min(best,vs(R,p)-s);return}if(j===E.length)return;let [u,v]=E[j],c=Math.min(left,a[u],a[v]);for(let t=0;t<=c;t++){a[u]-=t;a[v]-=t;f(j+1,left-t,s+vs(t,p));a[u]+=t;a[v]+=t}}f(0,R,0);return {best,M}}\nfunction digits(D,k,p){let R=k[0]-1,a=k.slice();a[0]=1;let scales=[],b=1;while(R){for(let i=0;i<R%p;i++)scales.push(b);R=Math.floor(R/p);b*=p}scales.reverse();let total=0n,P=BigInt(p),calls=0;function f(t){if(t===scales.length){total=(total+count(D,a))%P;calls++;return}let b=scales[t];function walk(last,used){if(used&&D[last]&1)f(t+1);for(let v=1;v<a.length;v++)if(a[v]>=b&&(D[last]>>v&1)){a[v]-=b;walk(v,used+1);a[v]+=b}}walk(0,0)}f(0);return [total,calls]}\nlet seed=188;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}\nfunction fact(n){let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f}\nlet total=0,feasible=0,unique=0,stronger=0,max=0;for(let k=0;k<300;k++){let o=2+rand(2),i=2+rand(2),R=3+rand(6),q=1+o+i,n=q+2,D=Array(n).fill(0),mult=Array(n).fill(0);mult[0]=R+1;mult[q]=mult[q+1]=1;for(let u=1;u<=o;u++)D[0]|=1<<u;for(let v=o+1;v<q;v++)D[v]|=1;for(let u=1;u<q;u++)for(let v=u+1;v<q;v++)if(rand(2))D[u]|=1<<v;else D[v]|=1<<u;for(let u=0;u<q;u++){D[q]|=1<<u;D[u]|=1<<(q+1)}D[q]|=1<<(q+1);for(let j=0;j<R;j++){mult[1+rand(o)]++;mult[o+1+rand(i)]++}let E=[];for(let u=1;u<=o;u++)for(let v=o+1;v<q;v++)if(D[u]>>v&1)E.push([u,v]);let M=mult.slice(),S=0n,F=0;function f(e,left,den){if(!left){S+=fact(R)/den;F++;return}if(e===E.length)return;let[u,v]=E[e],hi=Math.min(M[u],M[v],left);for(let z=0;z<=hi;z++){M[u]-=z;M[v]-=z;f(e+1,left-z,den*fact(z));M[u]+=z;M[v]+=z}}f(0,R,1n);let K=count(D,mult);if(K!==S)throw Error(\"minimal\");total++;if(F)feasible++;if(F===1)unique++;for(let p of [2,3,5]){let {best,M}=flow(D,mult,p),d=0;while(p**(d+1)<=M)d++;if(best!==Infinity){if(F===1&&vp(K,p)!==best)throw Error(\"exact\");let b=vs(Math.floor(R/p**d),p);if(best>b)stronger++;max=Math.max(max,best-b)}}}\nreturn{total,feasible,unique,stronger,max}")());
```
