# S183: exact reversed-bit separation for every odd multiplier

**Proved all odd multipliers >1; exact rational certificates through 255.** The scope is clock-uniform transitive-prefix/transitive-suffix tournaments, not the unrestricted Chan–Pak conjecture or Collatz.

[Source S183](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S183.md). Read missing44, other, induction, mining proofs. The physical 44 is archived, on the actual named 18-vertex parent, with three suffix and seven root flips, defect 499420. Its precise rewrite works at TT3 only. The terminal +2 operation is broader than the transitive chart because of its terminal marked triangle. Here we extend S183's transitive-chart escape from multiplier 3 to every fixed positive odd multiplier >1, and compute the *sharp* real separation using a finite carry game rather than an arbitrary cutoff.

## 1. Real reversal and exact bit-cylinder gap

On the 2-adic integers define phi(x)=sum_{i>=0} b_i(x) 2^(-i-1), with binary low-end digits b_i. This continuous map takes values in [0,1]; at dyadic endpoints two 2-adic addresses can have the same image. Let q>=3 be odd, s=v2(q−1), and x odd. Then x and qx agree in their first s bits and differ at bit s. Write
```
delta_q=min_{x in Z_2^*} |phi(qx)-phi(x)|.
```
This minimum exists by compactness. It is also the infimum over positive odd integers, which are dense in this domain.

Here is a quantitative positivity proof that does not assume real reversal is injective. Put N=floor(log2((q+1)2^(s+1)))+1. Suppose the difference is smaller than 2^(-N). The two reversal coordinates lie in adjacent half-cylinders for the common initial s bits, separated by their common dyadic boundary. Their distance to that boundary must each be smaller than 2^(-N). Thus, up to swapping, their length-N addresses must be those of X=A+2^s (upper side, all higher bits zero) and Y=A−2^(s+1) (lower side, all higher bits one), where A is their common residue mod 2^s, 0<A<2^s and odd. This holds also at the boundary itself, using the respective first s+1 bits to distinguish the two binary expansions. But neither qX−Y nor qY−X is zero as an ordinary integer, and both have magnitude strictly less than (q+1)2^(s+1)<2^N. Neither can vanish modulo 2^N. Contradiction. Hence
```
delta_q >= 2^(-N) >= 1 / (2(q+1)2^(s+1)).
```
This is the signed-integer seam that prevents adjacent binary cylinders from closing. Merely using the first bit of disagreement would not prove positivity, since two adjacent cylinders meet at a boundary.

## 2. Sharp rational gap by finite discounted carry control

Process x's bits low to high. Carry c initially 0; after input bit b in {0,1}, output digit e=(q b+c) mod2, next carry c'=floor((q b+c)/2). The possible carries are exactly contained in 0..q−1, an invariant finite set. The first s+1 bits determine the sign sigma of phi(x)−phi(qx): sigma=+1 if source bit s is 1, −1 otherwise. Their signed contribution is exactly 2^(-s-1); later bits cannot reverse the sign (and section 1 excludes equality).

For each sign separately solve the Bellman equation over q states
```
V_sigma(c)=min_{b=0,1} [sigma*(b-e)+V_sigma(c')]/2.
```
It is a contraction by 1/2 in sup norm, hence has a unique bounded solution. Iterating any minimizing stationary policy attains its value: telescope the recurrence and let the bounded terminal residual vanish. Each policy gives a finite transient followed by a cycle, so its value is rational (a finite dyadic prefix plus a rational repeating binary sum). Selecting a minimizing policy at the unique fixed point proves that the exact values are rational, and exact Bellman comparisons certify the policy, without trusting numerical iteration. Therefore
```
delta_q=min_{odd a<2^(s+1)} (1+V_sigma(floor(q*a/2^(s+1))))/2^(s+1),
sigma=2*bit_s(a)-1.
```
This is an exact finite optimization of a continuous infinite set with a genuine reusable construction of optimal eventually periodic 2-adic addresses. Truncating an optimal address at growing lengths gives positive odd integers approaching the sharp bound. It does not claim the optimal address is positive itself.

Exact values include:
- q=3: 1/6, winning prefix/carry/sign 1/0/-1
- q=5: 1/40, winning prefix/carry/sign 3/1/-1
- q=7: 9/112, winning prefix/carry/sign 1/1/-1
- q=9: 1/144, winning prefix/carry/sign 3/1/-1
- q=11: 61/384, winning prefix/carry/sign 1/2/-1
- q=13: 11/640, winning prefix/carry/sign 1/1/-1
- q=15: 19/480, winning prefix/carry/sign 1/3/-1
- q=17: 1/544, winning prefix/carry/sign 3/1/-1
- q=19: 549/4064, winning prefix/carry/sign 1/4/-1
- q=21: 25/672, winning prefix/carry/sign 3/7/-1
- q=23: 257/3968, winning prefix/carry/sign 1/5/-1
- q=25: 321/65024, winning prefix/carry/sign 1/1/-1
- q=27: 537/3968, winning prefix/carry/sign 1/6/-1
- q=29: 99/1984, winning prefix/carry/sign 1/3/-1
- q=31: 39/1984, winning prefix/carry/sign 1/7/-1
- q=33: 1/2112, winning prefix/carry/sign 3/1/-1
- q=65: 1/8320, winning prefix/carry/sign 3/1/-1
- q=81: 1/2176, winning prefix/carry/sign 7/17/-1
- q=101: 201/131008, winning prefix/carry/sign 3/37/-1
- q=127: 159/32512, winning prefix/carry/sign 1/31/-1
- q=129: 1/33024, winning prefix/carry/sign 3/1/-1
- q=255: 319/130560, winning prefix/carry/sign 1/63/-1
In particular S183's 1/8 bound at q=3 is sharpened to the exact 1/6. The values q=5,9,17,33,65,129 have 1/(2^(s+1)q); this is a certified finite pattern here, not an all-s theorem.

## 3. Uniform digit impossibility over any bounded odd-multiplier alphabet

The actual transitive suffix with port mask f has H_t(f)=1−J(f)+2^t f, with J(2f)=J(f), J(2f+1)=J(f)+f+(f mod2). Source S183 proves the exact pair-count/product relation |J(u)/u−phi(u)|<=bitlength(u)/u. We use its same physical J, not a freely adjustable register.

If H_(t+k)(g)=q H_t(f)+d at two distinct legal clocks, then 2^k g=q f and d+q−1=qJ(f)−J(g). After removing low zero padding, the odd parts obey u'=q u. Consequently
```
|d+q−1| >= q u delta_q − q bitlength(u) − bitlength(q u).
```
This gives an effective cutoff for every fixed q and bounded digit set. For an arbitrary finite set Q of odd multipliers >=3 and finite digit set D, take the maximum of the finitely many individual u cutoffs. At every legal step u grows by at least three, so no infinite clock-uniform lineage remains in this chart, even if q, d, port masks, prefix shifts, and suffix orders change at each step. This is stronger than the source's one-multiplier result, but only in the stated chart. It doesn't constrain even multipliers, which alter the defect equation, or one-clock returns and nontransitive components.

A separate exact certificate of positivity is the no-collision observation: if two distinct 2-adic addresses have equal real reversal, one must be an ordinary nonnegative integer (finite binary expansion), the other a negative integer (eventually ones). Multiplication by positive q cannot exchange those. A genuinely equal address would solve (q−1)x=0 in Z_2 and hence x=0, incompatible with odd x. This supplies a conceptual explanation for why the compact gap is positive without quantifying it.

## 4. Reproducibility and links

Exact policy certificates for every odd q through 255: 32,766 signed carry states. Independent direct integer reversal and J checks for all odd u<4096, every q in the menu: 260,096 cases. The finite policy solver uses approximate values only to choose a starting policy, then exact rational policy evaluation/improvement and checks Bellman inequalities; the proof of existence and positivity is independent of the finite runs.

Historical roots: S93 mixed precision golden trace, S99 critical parity queue, S112 mixed-weight root fibers. Weil's LFSR Ferrers primary heights (each-problem 1eb2c25fb3b2224c5e3e8da165f889fa60b7492e) motivate retaining the actual carry state instead of the first observed bit. The q=3 optimal gap is not a theorem about native Collatz convergence. S182's finite clone bank tariff remains separate.

## Executable exact certificate (Node.js)
```javascript
const data=Function("function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}function rat(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}function add(x,y){return rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}function shift(x,n){return rat(x[0],x[1]*(1n<<BigInt(n)))}function lt(x,y){return x[0]*y[1]<y[0]*x[1]}function next(q,c,b){let z=q*b+c;return [Math.floor(z/2),b-z%2]}function evalPolicy(q,sg,P,c){let seen=new Map(),r=[];while(!seen.has(c)){seen.set(c,r.length);let [u,d]=next(q,c,P[c]);r.push(BigInt(sg*d));c=u}let h=seen.get(c),L=r.length-h,a=0n,b=0n;for(let j=0;j<h;j++)a=2n*a+r[j];for(let j=h;j<r.length;j++)b=2n*b+r[j];return add(shift([a,1n],h),shift(rat(b,(1n<<BigInt(L))-1n),h))}\nfunction solve(q,sg){let V=Array(q).fill(0),P=Array(q).fill(0);for(let i=0;i<120;i++)V=V.map((_,c)=>{let w=[0,1].map(b=>{let [u,d]=next(q,c,b);return (sg*d+V[u])/2});P[c]=+(w[1]<w[0]);return Math.min(...w)});for(let i=0;i<100;i++){let W=P.map((_,c)=>evalPolicy(q,sg,P,c)),Q=P.slice(),changes=0;for(let c=0;c<q;c++){let w=[0,1].map(b=>{let[u,d]=next(q,c,b);return shift(add([BigInt(sg*d),1n],W[u]),1)});let b=lt(w[1],w[0])?1:0;if(lt(w[b],W[c])){Q[c]=b;changes++}else if(lt(W[c],w[b]))throw Error(\"bad policy\")}if(!changes)return [W,P];P=Q}throw Error(\"iteration\")}\nfunction sep(q){let s=0;while((q-1)%2**(s+1)===0)s++;let N=2**(s+1),ans=null,wit=null,pol=[solve(q,-1),solve(q,1)];for(let p=1;p<N;p+=2){let sg=(p>>s&1)?1:-1,c=Math.floor(q*p/N),i=+(sg===1),v=shift(add([1n,1n],pol[i][0][c]),s+1);if(ans===null||lt(v,ans)){ans=v;wit=[p,c,sg]}}return {q,s,ans,wit,pol}}\nlet vals=[],states=0;for(let q=3;q<=255;q+=2){let x=sep(q);states+=2*q;let bound=2**(Math.floor(Math.log2((q+1)*2**(x.s+1)))+1);if(x.ans[0]*BigInt(bound)<x.ans[1])throw Error(\"bound\");vals.push([q,x.ans.map(String).join(\"/\"),x.wit]);}return {states,vals}")();
console.log(data);
let count=0;
function rev(n){let a=0,b=1;while(n){a=2*a+n%2;n=Math.floor(n/2);b*=2}return [a,b]}
function J(n){let j=0;while(n){let k=Math.floor(n/2);if(n%2)j+=k+k%2;n=k}return j}
for(const [q,frac] of data.vals){let [a,b]=frac.split("/").map(BigInt);for(let u=1;u<4096;u+=2){let [x,l]=rev(u),[y,m]=rev(q*u),den=l*m,d=Math.abs(x*m-y*l);if(BigInt(d)*b<a*BigInt(den))throw Error("bad min");let err=q*Math.ceil(Math.log2(u+1))+Math.ceil(Math.log2(q*u+1));if(BigInt(Math.abs(q*J(u)-J(q*u))+err)*b<BigInt(q*u)*a)throw Error("escape");count++}}
console.log({count});
```
