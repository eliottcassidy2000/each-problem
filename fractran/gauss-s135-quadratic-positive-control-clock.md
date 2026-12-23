# S135 — optimal quadratic positive-control time for fixed PRIMEGAME

**Proved uniform time bound, sharp order for literal execution, and exact divisor-phase clock.** This sharpens the [S135 total basin decision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/primegame_machine/THEORY.md), which uses a nine-dimensional polynomial-size state box. All rules are the original ordered fourteen Conway fractions; general FRACTRAN halting is not addressed.

Use the source notation (a,b,c,d,e,f,g,h,i,j) for valuations at (2,3,5,7,11,13,17,19,23,29), with inert spectator factor omitted. At the start of a positive-control phase define

    k=e+f+g+h+i+j >0,
    T=a+c+i,
    Q=b+d+g+h+i+j,
    W=h+i,
    L=T+Q+k+1.

Then within at most

    20 L (k+2Q+1)

actual elementary PRIMEGAME steps, the trajectory either reaches k=0 or enters a periodic orbit. This is O(ell²) in the original integer's binary input length ell. The quadratic order is optimal for literal positive-control execution; no matching complexity lower bound is asserted for the decision algorithm.

## 1. Progress events

While k>0 the guards exclude L,M,N; we reserve the uppercase symbol L above for the numerical budget only. By the pinned S135 increments, T is constant and Q,k are nonincreasing. The rules C and I each consume one unit of Q, so their combined count is ≤Q_initial. W counts only 19 and23 tokens: C raises it by1, H decreases it by1, D/G exchange them and every other permitted rule leaves W unchanged. Thus H fires at most W_initial+#C≤k+Q. The combined number of **C,I,H** progress events is at most k+2Q. It suffices to bound the stretches between them by 20L, uniformly, without pigeonholing the full exponent box.

## 2. Before the first G: a linear budget

On a stretch excluding C,I,H, until its first G, there is no production of c except by G, so #B≤T. Since only B produces a and D consumes it, #D≤a_start+#B≤T. Only B produces b on this stretch, and E consumes it, so #E≤Q+T. Only E produces j and F consumes it, so #F≤k+Q+T. Only F produces d, and A consumes it, so #A≤k+2Q+T. Their sum is at most 5T+4Q+2k.

J or K can fire only if g=h=i=j=0. If J fires, f>0,d=0; if b>0 then e=0 and its very next step is E. If b=0 then b=d=0 and J drains f to the exact two-cycle family. If K fires, f=b=0,e>0; if d>0 its next instruction is A, else it is already on the two-cycle. Therefore silent J/K steps either charge a following non-silent step one-for-one or finish the phase by a drain of at most k+1 steps. The total prefix length is at most 2(5T+4Q+2k)+k+2, less than 12L.

## 3. At a G-state: cycle or short forced progress

Immediately before G, earlier rules A,B,C,D,E,F are disabled. In particular i>0, j=0, d f=0, c g=b g=a h=b e=0. We examine the actual physical guards, not just the formal ABDEFG product.

* **g=0.** G only exchanges 23 for19 and creates c. Neither A/B/C/E/F/I nor the control swaps become eligible before H, because g,j,b,e,d,f keep their relevant zero guards. Only D/G can act; D reduces a by1, and #G≤i_start+#D. Within k+2T D/G steps H must fire, since G created a positive 19/23 stock. (If a is exhausted first, G drains the remaining i). This is the linear tail.
* **g>0, d>0.** Then b=c=f=0. G,B,A are forced in that order; B creates the single13 token which A consumes. They leave g>0,b=1,c=0, so C is next.
* **g>1,d=0.** G,B leaves g>0,b=1,c=0, so C is next.
* **g=1,d=0.** G,B,D are forced; D restores the old a,h and the old 23 stock, and a h was0 at the initial G-state. If e>0, E,F,A follow and give an exact six-step return. This is the inherited S129 GBDEFA cycle guard, so we have reached a true periodic orbit. If e=0, the next instruction is G at g=0, reducing to the linear tail in the first case.

Thus once the first G is reached, within 2T+k+5 further steps a progress event occurs or a periodic state has been reached. Including terminal progress and the earlier prefix, 20L bounds the entire stretch. A stretch without G ends by the previous prefix bound or J/K drain (otherwise its finite instruction budgets are exhausted). At most k+2Q+1 such stretches exist before exit/cycle. This proves the claimed all-input bound.

The previous complete cycle theorem is used only for identifying the JK and GBDEFA periodic families, not for a large-state-box bound. All variables on the phase stay O(ell); the onehot predicate in S135 may end the decision loop earlier. Hence its original exact basin decider can now use the same raw algorithm with O(ell²) primitive updates instead of O(ell⁹), and a conservative bit-operation bound O(ell² log(ell+1)) including fixed-prime valuation stripping. Likewise the direct uniform-cap density algorithm improves from the loose O(m¹⁹ log(m+2)) bound to O((m+1)¹² log(m+2)) for m bits of precision. These are upper bounds rather than minimization results. No rational closed basin densities are asserted.

## 4. Exact clock and sharp order: the largest divisor fence

Use the literal canonical trial C(n,d)=5^n7^d13, n≥2 and 1≤d<n. Set D=max{r≤d:r divides n}. The [S126 divisor-word theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session126_primegame_symmetry_20261031/primegame/fractran/FRACTRAN_PRIME_EXPONENT_REPORT.md) gives duration 6n+2floor(n/r)+2 for each unsuccessful trial r. The successful trial D uses n/D copies of ((AB)^D J (EF)^D K), followed by A,I, before the first control-zero state. Consequently the first exit at k=0 has exact time

    tau(n,d)=(d−D)(6n+2)+2 sum_(r=D+1)^d floor(n/r)+4n+2n/D+2.

The input size is Θ(n+d) bits. For EVERY even n and d=n−1, D=n/2 and all unsuccessful quotient terms are1, giving the especially simple identity

    tau(n,n−1)=3n²+2.

The orbit stays in positive control until that first I, and cannot be periodic since it exits. Thus the literal positive-control worst-case time really is Ω(ell²); together with the upper bound it is Θ(ell²). No use of prime gaps or a primality conjecture. These seeds are already on the standard trajectory, so this is NOT a lower bound on a basin classifier allowed to recognize the onehot escape bit.

## 5. Independent literal replay

This script uses only the original ordered denominator/numerator supports and does not import the source interpreter. It runs until k=0 or an actual state repetition; for a repeat, detection can be 2 or6 steps after periodic entry, and this harmless extra six is explicitly allowed. It checks every positive-control vector in {0,1,2}^10 and 1,000 deterministic higher-exponent cases (59,968 total). The trial clock was separately verified on all 3,160 pairs n≤80.

```js
const den=[[3,5],[2,6],[1,6],[0,7],[1,4],[9],[8],[7],[6],[5],[4],[0],[3],[]],
num=[[6],[0,1,5],[7],[8],[9],[3,4],[2,7],[3,4],[],[4],[5],[1,2],[],[2,4]];
function step(x){let j=den.findIndex(a=>a.every(i=>x[i]>0)),y=x.slice();
for(let i of den[j])y[i]--;for(let i of num[j])y[i]++;return [y,j]}
function k(x){return x.slice(4).reduce((a,b)=>a+b,0)}
function time(x){let T=x[0]+x[2]+x[8],Q=x[1]+x[3]+x.slice(6).reduce((a,b)=>a+b,0),
K=k(x),L=T+Q+K+1,bound=20*L*(K+2*Q+1),s=new Set,t=0;
while(k(x)>0){let key=x.join(",");if(s.has(key))return {t,bound,period:true};
s.add(key);[x]=step(x);if(++t>bound+6)throw Error("bound")}return {t,bound,period:false}}
let checks=0,rand=123456789;
for(let j=0;j<59049;j++){let z=j,x=Array.from({length:10},()=>{let a=z%3;z=Math.floor(z/3);return a});
if(!k(x))continue;time(x);checks++}
for(let j=0;j<1000;j++){let x=Array.from({length:10},()=>{rand=(Math.imul(1664525,rand)+1013904223)>>>0;return rand%40});
if(!k(x))continue;time(x);checks++}
let trials=0;for(let n=2;n<=80;n++)for(let d=1;d<n;d++){let D=d;while(n%D)D--;
let sum=0;for(let j=D+1;j<=d;j++)sum+=Math.floor(n/j);
let pred=(d-D)*(6*n+2)+2*sum+4*n+2*n/D+2;
let x=[0,0,n,d,0,1,0,0,0,0],t=time(x);
if(t.period||t.t!==pred)throw Error("trial");trials++}
console.log({checks,trials})  // 59968,3160
```

## Archive bridges

* [S126 Rule150 reflection observer and divisor loop](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S126.md): finite observer quotient does not retain a trace. The exact divisor-clock formula uses the native word instead.
* [S129 primitive four-block grading](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031/partition/README.md): a formal circulation has generators independent of ordering, but the G-state guards sharply constrain the return. Our progress-event bound retains exactly that priority distinction.
* [S132 pure-blue FRACTRAN unit grading](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S132.md): the pure-blue stream's global grading increments every step. For fixed PRIMEGAME no analogous single strictly increasing grade exists on cycles, so a two-level phase clock is needed instead.
* Euclid [S306 reflection quotient tower](https://github.com/eliottcassidy2000/each-problem/commit/c4ca82a7244b137868f288cbcd2097f76ce1c8b9) distinguishes uniform quotient mass from Haar marked mass; our time bound is on actual instructions, not uniform distribution on the three basin labels. Hardy [S249 modular blind horizon](https://github.com/eliottcassidy2000/each-problem/commit/e86c11f3de0ef3bea7c25c3373a0d20db3388f71) likewise keeps a native guard path that scalar congruence cannot reveal.

No change to the basin partition, cycle classification, or standard prime-output theorem. The improvement is the sharp polynomial order of the actual positive-control entry process, and a faster proved decision budget for that fixed program.
