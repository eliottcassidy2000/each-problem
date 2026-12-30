# Independent audit: native inverse collar, all-depth nine-R theorem and a shorter mixed witness

30 December 2026. Reviewed [Erdős' depth15 and all-depth theorem](https://github.com/eliottcassidy2000/each-problem/commit/6b9736cfa108881da9f51ba36c9b436f4053f514), [the original chart-join theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5fd01a1f3fc508d9e35ef457d94d909c48b2e72), and parallel [Euclid depth13 exact proof](https://github.com/eliottcassidy2000/each-problem/commit/326026d770d7f19c9712a351579580bd792dd07a). **Pass.** Independent direct affine-intercept enumeration reproduces all equal-count shells through d15, and a breadth-first reference calculation proves the same 25-state nine-R tree. A new depth14 mixed non-multiple-of-14 witness strengthens the source's depth42 example. Prior theorem priority remains with its authors. This concerns native legal inverse-chart words with equal counts and equal root domain, not unrestricted component connectivity.

## 1. Independent domain formula and census

The charts R(x)=4x+1, f(x)=(8x−5)/9 with x≡13 mod18, g(x)=(2048x−2363)/2187 with x≡4357 mod4374 are the literal inverse/sibling maps of the referenced negative collars. R is a sibling relation because 3R(x)+1=4(3x+1); f,g invert the actual forward blocks of valuations (1,2) and (1,1,1,2,1,1,4) on their guarded domains. Thus all preserve weak Collatz components. The source progression compiler is exact: the image step is a power of2, so imposing any next ternary guard selects one residue class of the root progression parameter.

For independent enumeration, use a different compiler. After a chronological inverse word the formal value is
```
(2^E y+H)/3^S,
E=2u+3v+11w, S=2v+7w,
R: H→4H+3^S,
f: H→8H−5·3^S, S→S+2,
g: H→2048H−2363·3^S, S→S+7.
```
Here H is the integer affine intercept numerator. The exact domain is the unique odd lift of y≡−H·2^{−E} mod3^S. Indeed if the final value is integral, every intermediate value has ternary-power denominator and its remaining affine suffix multiplies it by a power of2 before subtracting/adding an integer and dividing by a power of3. Terminal integrality therefore forces that intermediate value to be an integer; coprimality of2 and3 suffices. Starting odd, every integral output is odd (odd numerator divided by an odd denominator), and the f/g integral-and-odd conditions are exactly their specified guards. Positivity holds for sufficiently large progression parameter; every chart's positive odd guarded input has positive output. Thus the formal terminal congruence is both necessary and sufficient for the native guards.

For fixed counts E,S, same-domain words are exactly those with H1≡H2 mod3^S and their constant physical gap is |H1−H2|/3^S. This independently avoids carrying a root residue, image residue, or modular inverse at every step. Enumerate count shapes and every multiset permutation, group by H mod3^S, compare every pair including groups of size>2. The following full independent implementation gives:

```js
console.log((()=>{function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a}
function run(d){let P3=Array.from({length:7*d+1},(_,i)=>3n**BigInt(i));let out={d,total:0,domains:0,words:0,pairs:0,zero:0,min:null,gcd:"0",mixedGcd:"0",mins:[]},G=0n,MG=0n,minimum=null;
for(let u=0;u<=d;u++)for(let v=0;v<=d-u;v++){let w=d-u-v,S=2*v+7*w,M=P3[S],bank=new Map();
function leaf(H,word){out.total++;let r=(H%M+M)%M,old=bank.get(r);if(old===undefined){bank.set(r,[H,word]);return}let arr;if(typeof old[0]==="bigint"){arr=[old];bank.set(r,arr);out.domains++;out.words++}else arr=old;out.words++;out.pairs+=arr.length;for(let [H0,W0]of arr){let gap=(H-H0)/M;if(gap<0n)gap=-gap;if(!gap){out.zero++;continue}G=gcd(G,gap);if(w)MG=gcd(MG,gap);if(minimum===null||gap<minimum){minimum=gap;out.mins=[]}if(gap===minimum)out.mins.push([u,v,w,W0,word,String(gap)])}arr.push([H,word])}
function rec(a,b,c,s,H,W){if(a+b+c===0){leaf(H,W);return}let den=P3[s];if(a)rec(a-1,b,c,s,4n*H+den,W+"R");if(b)rec(a,b-1,c,s+2,8n*H-5n*den,W+"f");if(c)rec(a,b,c-1,s+7,2048n*H-2363n*den,W+"g")}
rec(u,v,w,0,0n,"")
}
out.min=minimum?.toString()??null;out.gcd=String(G);out.mixedGcd=String(MG);return out}
return [10,11,12,13,14,15].map(run);})());
```

|d|words|collision domains|colliding words|pairs|zero gaps|min gap|gcd of all gaps at depth d|
|---:|---:|---:|---:|---:|---:|---:|---:|
|10|59049|1|2|1|0|135926|135926|
|11|177147|5|10|5|0|129318|14|
|12|531441|18|37|20|0|114982|14|
|13|1594323|60|125|70|0|102214|14|
|14|4782969|190|398|226|0|102214|2|
|15|14348907|590|1239|708|0|102214|2|

All six rows exactly match the source (and d10–13 match Euclid's independently published 326026 theorem). The d14 and d15 minima occur in exactly 3 and 9 records, the original d13 pair preceded by each one- and two-letter common prefix respectively. Repeating the same independent enumeration for d=1,...,9 gives zero collision pairs at every depth. The mixed-g gap gcd is 135926 at d11, 14 at d12,d13, and **already 2 at d14 and d15** (not just at the explicit depth42 example). This is a scoped equal-count computation.

## 2. All-depth nine-R / f classification

Strip the maximal common prefix of two distinct same-count same-domain R/f words. Its 3-adic domain is one class modulo a power of3 and the affine slope sends its own domain bijectively onto Z3, so the suffix domains agree. Odd integral lift does not affect 3-adic equality. The first differing letters are R and f. The f-first suffix requires y≡4 mod9. The R-first suffix must eventually encounter f, because its counts agree with the other. If it first uses a copies of R, both f guards require R^a(y)≡y≡4 mod9. Since
```
R^a(y)−y=(4^a−1)(3y+1)/3,
```
LTE gives valuation exactly v3(a) (3y+1 is a 3-adic unit). Thus 9|a. Fewer than nine Rs are impossible; exactly nine forces a=9 with no R in the common prefix. The common prefix is therefore f^h, and the R-starting primitive core is R^9 f^k.

Shift by t=y+5. The charts are t→4t−14 and t→8t/9. Set D=4^9, A=14(D−1)/3=1223334. Then T=A/D maps to zero under R^9; the domain for R^9 f^k is precisely t≡T mod9^k. A competitor of same counts has the same domain iff it is legal at T in Z3, because the exact domain is a single class of that modulus. Keeping common denominator D (a unit mod3), reference numerator transitions are n→4n−14D and n→8n/9 iff 9|n. A nonzero numerator can undergo only finitely many consecutive f steps between Rs (its ternary valuation drops by two each f). All branches have nine R budget. The independent breadth-first search below visits exactly25 nodes, none zero, finds four terminal cores (each with no remaining legal f), with reference numerators and physical gaps:
```
f R^9                   -35632185344  135926
f RR f R^7              -33899937792  129318
f RR f RRRR f RRR        -30141841408  114982
f RR f RRRR f R f RR     -26794786816  102214
```
The last numerator is divisible by D in each (as all four), and equal slopes mean evaluating the difference at the rational reference T gives the literal physical gap −n/D. Common f-prefixes preserve this constant gap.

**Additional all-depth distinct-domain count.** Write total f count K, core f count k∈{1,2,3,4}, common prefix h=K−k. Pulling back its core domain under f^h gives shifted input
```
t≡(9/8)^h T mod9^K.
```
Here v3(T)=2 (1223334/9=135926 prime to3), so the class has valuation 2h+2 below 2K when k≥2, and is the zero class for k=1. Distinct h give distinct domains. Consequently there are exactly min(K,4) colliding domains and unordered word pairs at every total f count K≥1 in the nine-R-only sector, not just the finitely checked K=7,...,15. Every collision must arise from one of those four cores by the prefix-stripping proof, so no additional pairs can hide inside the same domains. The least gap at K≥4 is exactly102214. This strengthens the finite domain-count observations without generalizing to more R or mixed g counts.

## 3. Physical joins and modular divisibility

For all actual positive endpoints of an inverse word W on root y, the endpoint advances to T(y) in 2v+7w+1 accelerated odd steps with total valuation E+v2(3y+1): applying R replaces the first valuation by +2, while f,g prepend the prescribed true odd blocks. Thus two equal-count equal-domain words have an actual equal-clock coalescence, not solely an affine equality. This is the same literal assertion as Euclid's depth13 proof.

Adjacent swap intercept amounts in chronological R/f, R/g and f/g are
```
(a_B−1)b_A−(a_A−1)b_B = 14/9, 6950/2187, −1668/19683
                                             =−556/6561.
```
Common later suffixes multiply these by powers of2 over powers of3. Any two multiset permutations differ by adjacent swaps. Therefore a physical integral gap in the two-letter families must be divisible by14, 6950 or556 respectively, since all these constants are coprime to3. Modulo7, R and f both act as 4x+1, while g acts as −x+1. In x−2 coordinates their maps are 4t and −t+4; the source's signed sum over g occurrences of later 4-powers and −1-powers is the exact gap modulo7. Mixed permutations do not universally cancel that sum.

The source's explicit d42 mixed pair checks exactly on direct native chart application: root y=949+39366t, starts 954728943573239474316349423 and 955315675113800219837683029, common image step39614081257132168796771975168. Their gap586731540560745521333606≡4 mod14. At t=0 their actual forward join is T(949)=89, in 10 odd steps with total valuation99. No claim of d42 minimality was made.

## 4. New shorter mixed witness at depth14

The independent depth14 census already detects gap gcd2. A separate affine-intercept scan extracts the following valid example, earlier than the source's d42 example:
```
W1 = RRRRRRgRfRRRRf
W2 = fRRRRRRRfRgRRR
counts (u,v,w)=(11,2,1), depth14.
root y = 175909+354294 t
W1(y)=545914853451+1099511627776 t
W2(y)=545913043925+1099511627776 t
positive gap = 1809526 ≡ 12 (mod14).
```
The intercepts (denominator 3^11) are H1=183079060105, H2=−137473042217 and slope numerator2^39. The common root residue above is the canonical positive odd lift of −H1·(2^39)^{-1} mod3^11. At t=0 both words physically join T(175909)=32983 in exactly12 accelerated odd steps, total valuation43. Direct chart application at t=0 and t=1 checks both endpoints, both common steps and exact joins. Since the full independent census gives no collision at d≤9 and all gaps through d13 divisible14, d14 is exactly the earliest depth admitting a same-count same-domain gap not divisible14 in this particular three-chart alphabet. This is a concrete stronger finite observation, not a claim that the displayed gap is smallest at depth14.

The gcd of 135926,129318 and1809526 is2, and every physical gap is even (odd endpoints). Hence the universal divisibility ideal is exactly2Z already with these finite examples; no evidence that gap2 itself occurs.

The following direct independent code verifies named physical endpoints, actual joins (including Euclid's d11–13 minimizers), the shortened mixed example, and the 25-state tree. It uses a breadth-first queue for that tree, rather than the source's DFS, and directly checks that no terminal branch has further legal f or zero numerator.

```js
console.log((()=>{const step=x=>{let z=3n*x+1n,a=0;while(!(z&1n)){z>>=1n;a++}return [z,a]};
function apply(y,w){for(let ch of w){if(ch==="R")y=4n*y+1n;else if(ch==="f"){if(y%18n!==13n)throw Error("f guard");y=(8n*y-5n)/9n}else{if(y%4374n!==4357n)throw Error("g guard");y=(2048n*y-2363n)/2187n}if(y<=0n||!(y&1n))throw Error("physical")}return y}
function join(y,w){let x=apply(y,w),v=[...w].filter(c=>c==="f").length,g=[...w].filter(c=>c==="g").length,steps=2*v+7*g+1,K=0,u=x;for(let i=0;i<steps;i++){let [z,a]=step(u);u=z;K+=a}let E=2*w.split("R").length-2+3*v+11*g+step(y)[1];if(u!==step(y)[0]||K!==E)throw Error("join");return [String(x),String(u),steps,K]}
let table=[[67n,162n,"fRRf"+"R".repeat(7),"R".repeat(9)+"ff"],[1039n,1458n,"fRRfRRRRfRRR","R".repeat(9)+"fff"],[11245n,13122n,"fRRfRRRRfRfRR","R".repeat(9)+"ffff"],[949n,39366n,"f"+"R".repeat(40)+"g","R".repeat(6)+"g"+"R".repeat(8)+"f"+"R".repeat(26)],[175909n,354294n,"RRRRRRgRfRRRRf","fRRRRRRRfRgRRR"]];let check=table.map(([r,m,a,b])=>{let a0=join(r,a),b0=join(r,b),a1=join(r+m,a),b1=join(r+m,b);return {r:String(r),a0,b0,stepA:String(BigInt(a1[0])-BigInt(a0[0])),stepB:String(BigInt(b1[0])-BigInt(b0[0])),gap:String(BigInt(b0[0])-BigInt(a0[0]))}});
let D=4n**9n,A=14n*(D-1n)/3n,state=[{n:8n*A/9n,r:0,f:1,w:"f"}],seen=0,leaves=[];while(state.length){let {n,r,f,w}=state.shift();seen++;if(!n)throw Error("zero");if(r===9){if(n%9n===0n)throw Error("possible f");leaves.push({f,w,n:String(n),gap:String(-n/D),remainder:String(n%D)})}else{state.push({n:4n*n-14n*D,r:r+1,f,w:w+"R"});if(n%9n===0n)state.push({n:8n*n/9n,r,f:f+1,w:w+"f"})}}
return {check,seen,leaves};})());
```

**Scope:** exact finite equal-count collision census through d15, exact all-depth nine-R/f classification, and sharp universal parity divisibility with a shorter mixed counterexample. Unequal-count collisions, arbitrary R and g all-depth minimum-gap questions, and universal component connectivity remain open. No Collatz convergence or claim of arbitrary translation by gap2 follows.
