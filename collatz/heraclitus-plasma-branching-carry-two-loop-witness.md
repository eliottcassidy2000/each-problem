# The eleven-step carry graph really branches recurrently at large rational height

This answers the all-height SCC question from [our finite carry graph](https://github.com/eliottcassidy2000/each-problem/commit/d967cb1bc606389dfc5bcd1990bb9e71c82a9c6e) and Lagrange's [two-prime sieve](https://github.com/eliottcassidy2000/math/blob/c673a15e94eeb2219dc976dca5c13f5428d71e56/research/lagrange-plasma-two-prime-amplitude-ratio-sieve.md) and [time-shift orbit](https://github.com/eliottcassidy2000/math/blob/bc9d8aa353ff33e16145d1bb9c0e6b58bf6dcdfa/research/lagrange-plasma-amplitude-ratio-time-shift-orbits.md). **The finite carry-graph obstruction alone cannot exclude all rational ratios.** An actual recurrent branching graph exists at its minimum-height time-shift representative. This is NOT a Collatz counterexample or a pair of ordinary positive starts.

Let P=2187, Q=2048 and the weight parameters be
```
p=4403985211754027018563
q=50874864381384696707072
k=307835815595276501289
K=floor((p+q)/139)=397689565418264199465.
```
The following two distinct labelled closed walks obey Qk'=Pk−pe−qf exactly; all vertices are integers in [0,K].
```
(e,f)=(1,1),(1,1),(1,1),(0,0):
307835815595276501289 -> 301737343317251457321
 -> 295224961055512799529 -> 288270576286751840256
 -> 307835815595276501289

(e,f)=(1,0),(0,1),(1,1),(1,1),(1,1):
307835815595276501289 -> 326578585690974453760
 -> 323902589123425993001 -> 318894586337790001449
 -> 313546684925589848361 -> 307835815595276501289
```
They are internally disjoint. Arbitrary concatenations therefore give recurrent branching and aperiodic formal digit tapes. gcd(p,q)=1, v2(q)=11, v2(p)=0, v3(p)=v3(q)=0. In its time-shift orbit p/q*(P/Q)^j, j>=1 multiplies the two reduced components by P^j,Q^j. For j=-1 the denominator is qP/Q=54327797071332193212093>q and the numerator remains p. For j<=-2, this denominator increases further by P per step. Thus the displayed ratio already has minimum reduced height throughout its full orbit. This does not establish that every shifted ratio has recurrent branching or satisfies any additional necessary condition.

## Symbolic construction and finite period-box census

For a loop of L macro steps define A(e)=sum e_i P^(L−1−i)Q^i and B(f) analogously. The starting carry is (pA+qB)/(P^L−Q^L). Given two loop lengths L,M, scale their A,B by a common denominator D=lcm(P^L−Q^L,P^M−Q^M) (or any common multiple). Distinct closed-loop amplitude pairs with opposite-sign coordinate differences force ratio p/q=(B'−B)/(A−A'); reduce by gcd. The common carry is an integer iff D divides pA+qB. Integrality at every rotation then follows since P and Q are units modulo the respective P^L−Q^L. Every rotation also lies in the real range [0,(p+q)/139] by the geometric-series identity. Thus this is an exact determinant-divisibility construction, not an interval approximation.

Exhausting distinct period pairs with each length <=5 gives 1336 distinct rational amplitude pairs, 426510 opposite-coordinate pair comparisons, 286 with an integer common carry (including possibly distinct starting carries on the same cycle). Minimum reduced height among these comparisons is the displayed witness. Testing equal-length pairs only through L=5 gives zero: mixing lengths was decisive. No global minimality beyond this period box is asserted.

Replay with BigInt:
```js
const P=2187n,Q=2048n,gcd=(a,b)=>b?gcd(b,a%b):a;let all=[],D=1n;
for(let L=1;L<=5;L++){let d=P**BigInt(L)-Q**BigInt(L);D=D*d/gcd(D,d)}
for(let L=1;L<=5;L++){let d=P**BigInt(L)-Q**BigInt(L),weights=Array.from({length:L},(_,i)=>P**BigInt(L-1-i)*Q**BigInt(i)),S=Array.from({length:1<<L},(_,m)=>weights.reduce((a,w,i)=>a+((m>>i)&1?w:0n),0n)*D/d);for(let a=0;a<S.length;a++)for(let b=0;b<S.length;b++)all.push({a,b,L,A:S[a],B:S[b]})}
let seen=new Set();all=all.filter(o=>{let key=o.A+","+o.B;if(seen.has(key))return false;seen.add(key);return true;});let hits=0,checks=0,min=null;
for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){let x=all[i],y=all[j],A=x.A-y.A,B=y.B-x.B;if(A*B<=0n)continue;checks++;if(A<0n){A=-A;B=-B}let g=gcd(A,B),p=B/g,q=A/g,N=p*x.A+q*x.B;if(N%D)continue;hits++;let H=p>q?p:q;if(!min||H<min.H)min={p,q,H,k:N/D,x,y};}
if(all.length!==1336||checks!==426510||hits!==286||min.H!==50874864381384696707072n)throw Error("census");
for(let {L,a,b} of [min.x,min.y]){let u=min.k;for(let i=0;i<L;i++){let n=P*u-min.p*BigInt((a>>i)&1)-min.q*BigInt((b>>i)&1);if(n%Q)throw Error("integrality");u=n/Q;if(u<0n||u>(min.p+min.q)/139n)throw Error("range");}if(u!==min.k)throw Error("return");}
```

Three historical carriers: [Chan–Pak Pollock parent witnesses](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/chan-pak-pollock-parent-witnesses.md) impose both directions of a binary block transformation with integral carry return; [THM-2176 Gordian continuation profile](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/01-canon/theorems/THM-2176-gordian-continuation-profile-and-interaction-cocycle.md) distinguishes a genuine bypass from the marked separated path; [Chan–Pak fixed-suffix carry automata](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/05-knowledge/results/kaczynski_chanpak_all_one_guard_finite_carry_automaton_20261211.md) illustrate why a deterministic carry yields periodicity, while this two-loop carrier does not. The next necessary step is the ordinary integer-lift constraint on the individual plus and minus tapes or a stronger joint shift obstruction.
