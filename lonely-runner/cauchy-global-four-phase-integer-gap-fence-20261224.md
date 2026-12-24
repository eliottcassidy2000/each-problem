# Exact GLOBAL four-phase shared-circle maximum for integer gaps ≥3

Follow-up to the explicit witness https://github.com/eliottcassidy2000/each-problem/commit/2a176c4235c074a96f8077439235bba915080788 and peers' fixed-third/fourth results. Consider four offsets {0,d,d+e,d+e+f} with integers d,e,f≥3. In the shared fast phase limit at normalized local interval [0,1/14], the unique maximizing triple of gaps, up to reflection, is **(3,15,3)** and the maximum good fraction is **5251/8820**. This is a complete finite-reduction proof for the family of four common-offset phases, not unrestricted Lonely Runner or arbitrary relative speeds.

## Tail reduction
Scale slow variable u to [0,1] and fast circle length 14. Bad arcs each length2. Use pair-overlap tent T(q) from https://github.com/eliottcassidy2000/each-problem/commit/e87792c4301ae253134e6ccda3a54141c979a63e: T(q)≤2/7+2/q, T(q)≤3/8 for integers q≥6, T(3)=2/3,T(4)=1/2,T(5)=2/5. The three-phase union bound is B₃≥14/3. To match the exhibited good mass requires total bad length integral B≤3569/630.

1. If an external gap d or f≥42, separate the exterior singleton from its other three phases. The union gains at least 2−3(2/7+2/42)=1 beyond B₃, hence B≥17/3>3569/630.
2. If e≥316 and not both d=f=3, internal pair overlaps sum to at most 7/6. The four cross-pair offsets are each ≥e, so Bonferroni gives B≥8−7/6−4(2/7+2/e)>3569/630, using 8/316<8/315.
3. The only remaining unbounded ray has d=f=3, e≥316. Put w=e+3, U(u)=bad union of centers 0 and3u. Its length L(u)=2+min(3u,2), and the second pair is U(u)+wu. Exact bad length is 2L(u)−|U(u)∩(U(u)+wu)|. As w→∞ the mean of the overlap is ∫ L²/14; the limiting good fraction is ∫(1−L/14)²du=257/441. Bound the averaging error: on a full fast period of length P=14/w freeze U at the left endpoint u0. Its symmetric difference from U(u) has length ≤6(u−u0), so replacing both sets inside the overlap costs ≤12(u−u0). Replacing the mean L(u)²/14 by L(u0)²/14 costs ≤(12/7)(u−u0) by L≤4 and Lipschitz3. Average the ramp over full blocks, plus incomplete last block of length <P whose overlap and mean each lie in [0,4]. Total overlap integral error ≤(6+6/7+4)P=(76/7)P. Hence normalized good fraction ≤257/441+76/(7w). At w≥863 (e≥860) this is strictly below 5251/8820 because the margin is 37/2940 and 863>31920/37.

Thus by reflection d≤f we need only 3≤d≤f≤41, 3≤e≤315, and d=f=3,e=316..859.

## Exact finite closure
Use the second-order Bonferroni filter B≥8−Σ_pairs T(q). Reject if the six-pair overlap sum <1471/630. Pair tent values have exact rational representations. For the remaining triples, integrate by exact rational clipping at all pair order/length breakpoints (14k+ε)/q with ε=−2,0,2. The complete finite bank has 244,684 triples; only 935 survive the rational filter. All are clipped exactly; unique equality case is (3,15,3).

```javascript
function exactUnion(S){let g=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},Q=(a,b=1n)=>{let c=g(a,b);return [a/c,b/c]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;let L=[[0n,1n],[1n,1n]];for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){let s=S[i]-S[j];for(let k=-1;k<=Math.ceil(s/14)+1;k++)for(let e of [-2,0,2]){let a=14*k+e;if(a>0&&a<s)L.push(Q(BigInt(a),BigInt(s)))}}L.sort(cmp);function U(t){let q=S.map(v=>{let x=BigInt(v)*t[0]%(14n*t[1]);if(x<0n)x+=14n*t[1];return Q(x,t[1])}).sort(cmp),z=[0n,1n];for(let i=0;i<q.length;i++){let b=sub(i===q.length-1?add(q[0],[14n,1n]):q[i+1],q[i]);z=add(z,cmp(b,[2n,1n])<0?b:[2n,1n])}return z}let z=[0n,1n];for(let i=1;i<L.length;i++)z=add(z,mul(mul(sub(L[i],L[i-1]),add(U(L[i]),U(L[i-1]))),[1n,2n]));return sub([1n,1n],mul(z,[1n,14n])).map(String)}
function tent(q){let k=Math.floor(q/14),r=q%14,a=r<=2?4*r-r*r:r<=12?4:4+(r-12)**2;return[BigInt(8*k+a),BigInt(2*q)]}
function pass(S){let n=0n,d=1n;for(let i=0;i<4;i++)for(let j=0;j<i;j++){let [a,b]=tent(S[i]-S[j]);n=n*b+a*d;d*=b}return 630n*n>=1471n*d}
let n=0,tested=0,top=[],best=[5251n,8820n];
function run(d,e,f){let S=[0,d,d+e,d+e+f];n++;if(!pass(S))return;tested++;let x=exactUnion(S).map(BigInt),cmp=x[0]*best[1]-best[0]*x[1];if(cmp>0){best=x;top=[]}if(cmp>=0)top.push({d,e,f,m:x.map(String)})}
for(let d=3;d<=41;d++)for(let f=d;f<=41;f++)for(let e=3;e<=315;e++)run(d,e,f);
for(let e=316;e<=859;e++)run(3,e,3);
console.log({n,tested,best:best.map(String),top});
```
Output:
{"n":244684,"tested":935,"best":["5251","8820"],"top":[{"d":3,"e":15,"f":3,"m":["5251","8820"]}]}.

The key structural fact is that the only dangerous large gap is *between two tight pairs*, not between a singleton and a triple. Freeze that pair–pair correlation jointly, rather than conditioning on two independent pair tents. This proves the global optimum for integer-gap quadruples in the common-fast-phase limiting chart.
