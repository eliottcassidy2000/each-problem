# Exact fatal divisor and cover budget for competing maximizing clocks, at every height

Archive transfer 498, index 4209, Death-star S58e [global-not-local correction](https://github.com/eliottcassidy2000/math/commit/1c9ddc42239a7b4632218573a7d06e892b9db482). The source shows the two active edges only pin a local maximum; harmonic tests at one denominator need not control the global maximum. [Pass 497](https://github.com/eliottcassidy2000/each-problem/commit/9d7499fea79f9b2f3b63b29a278ca6f21efc636b) handles the AP founder's unique reflection pair. The [peer's independent multiple-maxima theorem](https://github.com/eliottcassidy2000/each-problem/commit/d23f4f94f5a50cb2e1a60a93cde039f00f596365) covers h<=1/3, choosing one surviving phase or preserving them all. We extend to every possible height 0<h<=1/2, obtain a new closed-form fatal-divisor cutoff, and give a physical competing-clock counterexample to choosing the largest denominator to minimize the number of additions. Atlas starting point: [marked row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md).

## Finite named maximizing clock bank

Fix a finite nonempty integer speed set V and h=M(V), the maximum of min_v ||vt||. This h is positive, at most 1/2. The maximizing times form a finite set T of rational phases a/q in lowest terms (the piecewise-linear function has no constant open interval, slopes are nonzero; a maximum is a pinch of opposite slopes from possibly the same speed). The denominator q divides the corresponding speed sum. The question is adding distinct positive speeds, without any upper size bound, preserving h and covering all requested integer divisors 2..N. Adding cannot raise h. At least one original maximizing phase must survive every added speed.

For a chosen phase a/q and divisor group E, put lambda=lcm(E) and Q=q/gcd(q,lambda). The exact single-new-speed criterion is

    floor(Q/2)/Q >= h.

Proof: multiples of lambda have residues, after multiplying by a unit a, precisely the subgroup of multiples of gcd(q,lambda). Its maximum centered distance normalized by q is floor(Q/2)/Q. If the inequality holds, choose a multiple realizing it and add arbitrary multiples of lcm(q,lambda) to obtain positive arbitrarily large distinct speeds. This proves sufficiency as well as necessity. Unlike the h<=1/3 case, Q>1 does not always suffice; at h=4/9 for instance Q=3 is forbidden.

## Closed-form fatal cover threshold

Call a divisor Q of q bad when floor(Q/2)/Q<h. Set

    B(q,h)=max{Q|q : floor(Q/2)/Q<h},
    R(q,h)=q/B(q,h).

The bad set is nonempty (Q=1); q itself is not bad since the original speeds attain h at a/q.

R(q,h) is exactly the smallest integer divisor request r>=2 that cannot be covered by any speed preserving this phase. Indeed r=R gives Q=B. Conversely any r with bad Q has gcd(q,r)=q/Q>=q/B, so r>=R. Such a bad request was necessarily absent from the original founder (otherwise its existing multiple contradicts maximality at this phase).

Therefore:

    N_max = max_(a/q in T) R(q,h) - 1

is the **exact finite coverage cutoff** if any one original maximizing phase may survive. For N<=N_max, select the appropriate phase and use one speed per as-yet-uncovered divisor, feasible by the criterion. For N>N_max every original maximizer is killed by its own fatal request. If all named maxima must survive, the smallest R is a necessary cutoff, and joint CRT feasibility may impose a further restriction.

For h<=1/3, every Q>=2 is good, so R=q and N_max=max q−1. For h>1/3 only odd Q can be bad apart from 1; their threshold is Q<1/(1−2h), interpreting h=1/2 as infinity. Thus the largest bad divisor is a local arithmetic cutoff; it cannot be replaced by q itself.

## Exact number of additions at any height

Feasibility is monotone under reducing gcd: if g|q is good when floor((q/g)/2)/(q/g)>=h, all divisors of g are also good, because the corresponding cyclic residue subgroup becomes larger. Let G_max be the divisibility-maximal good gcds. Each good new speed belongs to one of these gcd bounds, and can cover only divisors r with gcd(q,r)|g for that bound. Conversely, any group of requests of this type has gcd(q,lambda)|g, so one new speed is feasible. Hence for missing divisor set D the exact minimum at this phase is ordinary set cover by the columns

    D_g={r in D: gcd(q,r)|g}, g in G_max.

Choose the minimum of this cover number over the actual named maximizing clocks. When h<=1/3 the only bad Q is1, so G_max={q/p : primes p|q}; the columns coincide with the peer's maximal prime-power-slot miss conditions. For larger h the minimal good quotients Q=q/g are the divisibility-minimal members of the good set, not merely prime labels. The number of columns is at most the divisor count of q. For simultaneous preservation of all named maxima, the peer's overlap-core CRT criterion applies with these same actual residue bands at any h, not with an unmarked product of probabilities.

## Physical examples

1. V={9,12,29,44,55}, h=2/7. The *entire* maximizing set is {2/7,5/7,4/21,17/21,11/28,17/28}. At N=8 the missing requests are 7 and 8. The q=7 phase cannot survive, q=21 can be preserved with ONE new speed v=56 (its phase at 4/21 is 2/3); q=28 requires TWO because 28 divides lcm(7,8)=56. So the largest maximizing denominator is NOT always the cheapest one, even though it gives the longest possible range. The any-survives cutoff is 27; preserving all phases already fails at7.
2. V={1,8}, h=4/9. Its two maximizing phases are 4/9 and 5/9. At q=9, Q=3 is bad, hence R=3. Cover_2 is already satisfied, but no extra multiple of 3 can preserve the height. N_max=2, not q−1=8.
3. The first example's denominator set is 7,21,28: 21 and28 are the 3-4 legs scaled by7, and 35 is their Pythagorean hypotenuse. Neither 35 nor the triangle is an extra maximizing clock. The specific arithmetic mechanism is that 21 does not divide56 while 28 does.

## Replays

A pair-sum exhaustive checker (not a claim that every pair sum is active) confirms all maximizing times in the two examples and determines rational maxima of every speed subset of {1,...,10} of size at least two (1,013 sets). For each distinct maximizing denominator, check every request r up to q directly over every multiple residue. 1,078 clocks, 9,256 comparisons: single-request feasibility and first fatal cutoff formula agree. A separate test on all speed subsets of {1,...,8}, sizes at least two, N=2..10, compares direct subset-partition feasibility against the divisibility-maximal-gcd column set cover: 2,394 cases and 18,222 direct subset checks.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function max(V){let num=0,den=1,Qs=new Set,TS=new Set;
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){let q=V[i]+V[j];
 for(let a=1;a<q;a++){let m=q;for(let v of V){let r=a*v%q;m=Math.min(m,r,q-r)}
 if(m*den<num*q)continue;
 if(m*den>num*q){num=m;den=q;Qs.clear();TS.clear()}
 let g=gcd(a,q);Qs.add(q/g);TS.add([a/g,q/g].join("/"))}}
 let g=gcd(num,den);return {h:num/g,b:den/g,Qs:[...Qs],TS:[...TS]}}
let fam=0,clock=0,tests=0;
for(let mask=1;mask<1<<10;mask++){let V=[];for(let i=0;i<10;i++)if(mask>>i&1)V.push(i+1);
 if(V.length<2)continue;let {h,b,Qs}=max(V);fam++;
 for(let q of Qs){let Qbad=1;for(let Q=1;Q<=q;Q++)if(q%Q===0&&Math.floor(Q/2)*b<h*Q)Qbad=Q;
 let R=q/Qbad,first=0;clock++;for(let r=2;r<=q;r++){
 let ok=false;for(let v=0;v<q;v++){let z=r*v%q;if(Math.min(z,q-z)*b>=h*q){ok=true;break}}
 let Q=q/gcd(q,r);if(ok!==(Math.floor(Q/2)*b>=h*Q))throw Error("feasibility");
 if(!ok&&!first)first=r;if(V.some(v=>v%r===0)&&!ok)throw Error("covered fatal");tests++}
 if(first!==R)throw Error("cutoff");}}
if(fam!==1013||clock!==1078||tests!==9256)throw Error("census");
console.log({fam,clock,tests,example:max([9,12,29,44,55]),high:max([1,8])});
let cases=0,groups=0;
for(let mask=1;mask<1<<8;mask++){let V=[];for(let i=0;i<8;i++)if(mask>>i&1)V.push(i+1);
 if(V.length<2)continue;let {h,b,Qs}=max(V);
 for(let q of Qs)for(let N=2;N<=10;N++){
 let D=Array.from({length:N-1},(_,i)=>i+2).filter(r=>!V.some(v=>v%r===0)),n=D.length;
 let OK=new Uint8Array(1<<n),L=new Uint16Array(1<<n);L[0]=1;
 for(let s=1;s<(1<<n);s++){let i=31-Math.clz32(s&-s),d=gcd(q,D[i]),r=L[s^(1<<i)];L[s]=r*d/gcd(r,d);
 for(let v=0;v<q;v+=L[s])if(Math.min(v,q-v)*b>=h*q){OK[s]=1;break}groups++}
 let memo=new Int16Array(1<<n).fill(-1);memo[0]=0;
 function solve(s){if(memo[s]>=0)return memo[s];let t=s&-s,z=100;
 for(let a=s;a;a=(a-1)&s)if((a&t)&&OK[a])z=Math.min(z,1+solve(s^a));
 return memo[s]=z}
 let feas=[];for(let g=1;g<=q;g++)if(q%g===0&&Math.floor(q/g/2)*b>=h*q/g)feas.push(g);
 let maximal=feas.filter(g=>!feas.some(f=>f>g&&f%g===0));
 let C=maximal.map(g=>D.reduce((s,r,i)=>s|((g%gcd(q,r)===0?1:0)<<i),0));
 let dp=new Int16Array(1<<n).fill(100);dp[0]=0;
 for(let s=0;s<1<<n;s++)for(let a of C)if((s|a)!==s)dp[s|a]=Math.min(dp[s|a],dp[s]+1);
 if(solve((1<<n)-1)!==dp[(1<<n)-1])throw Error("cost");cases++;
 }}
if(cases!==2394||groups!==18222)throw Error("cover census");console.log({cases,groups});
```

The conclusion is an exact extension compiler for a **given** founder and its genuine maximizing times. It cannot certify that a *candidate* local maximum is the global one, cannot extract an AP core from arbitrary speed sets, and does not constrain the total number of speeds to N−1.
