# Distinct-reference product sharpens the fresh cooled-spill exclusion

Companion to [the first linear extension](./cooled-immediate-fresh-linear-exclusion.md), commit d7676dd0a0323fefae637738c8a0f32f8cb7c37a. Fix L>=10,m≡1 mod8, y=8^L m−5, w=(9^L m−5)/4. Immediate-fresh means the first inverse exponent at w is not4. Depth below counts accelerated odd inverse edges unless explicitly called total exponent (shortcut inverse length).

**Uniform theorem.** Put

    G_L=(9/8)^L/(L+1)^{1/4}.

No immediate-fresh inverse word of length 1<=r<=2L+h has endpoint less than y whenever (3/2)^h<=G_L. This improves the extra depth to

    h = (log(9/8)/log(3/2)) L − O(log L),

about .29049L rather than .0238L in the previous elementary per-edge bound. No exponent cap or extra congruence on m is assumed.

## 1. Distinct odd reference product

For any reverse magnitude edge in the minus chart,

    2^a/3 = (n'/n)/(1+1/(2^a n)).

A reverse sequence which leaves a cycle cannot repeat an off-cycle state, because the forward map is deterministic and a repetition would make that state periodic. This gives a useful product bound: if n_j are r distinct positive odd pre-edge magnitudes at least5, then sorting them gives n_j>=5+2j, whence

    prod_j(1+1/(2^{a_j} n_j))
      <= prod_{j=0}^{r−1}(1+1/(4j+10))
      <= ((r+2)/2)^{1/4}.

The final estimate is exact: for t=j+2, log(1+1/(4t+2))<=1/(4t+2), and the midpoint integral bound for the convex function 1/x gives log((t+1)/t)>=1/(t+1/2). Sum and telescope.

At the 2L-edge prefix, the first a>=6 branch reduces the first exponent by2 and is an immediate off-cycle word from negative seed5. All pre-edge magnitudes, including5, are distinct odd>=5. Let lambda=2^S/3^{2L} for this modified word and n its final magnitude. The product identity gives lambda>=n/[5(L+1)^{1/4}]. Thus its actual positive endpoint satisfies

    x=lambda·9^L m−n >= (n/5)[G_L(y+5)−5].

For the first a=2 branch, the negative reference becomes even magnitude2. Its next exponent cannot be2 at length2L (that would terminate at3), so it goes to odd magnitude>=11 in the basin of1. Subsequent odd pre-edge magnitudes are distinct and >=11; 1,3,5,7,9 cannot reach such a vertex in the forward minus system. The departure from2 has 2^a n>=32, so this first factor in the remaining 2L−1-edge correction is <=33/32. For the subsequent 2L−2 edges, sort their odd pre-edge magnitudes, obtaining factors bounded by 1+1/(4j+22). The same midpoint proof, now with t=j+5, gives the total correction

    D_2 <= (33/32)((2L+3)/5)^{1/4} <= (L+1)^{1/4}.

For the last inequality, (33/32)^4<5/4 and (2L+3)/4<=L+1. Including the first exponent2, lambda>=2n/[3(L+1)^{1/4}] for the original word, giving

    x=lambda·9^L m/4−n >= n[(G_L/6)(y+5)−1].

Here n>=11. In the first case n>=9, so, since G_L>=1 and y>=3, both cases imply x+1>=G_L(y+1). Every further actual inverse edge obeys x'+1>=2(x+1)/3, even after the negative reference precision has run out. After h edges, the desired lower bound follows. Depths <=2L are covered by the earlier spill theorem. The condition is an exact integer test:

    3^{4h}8^{4L}(L+1) <= 2^{4h}9^{4L}.

## 2. Exact finite strengthening for L=10,...,16

There is substantially more room if the final negative magnitude at depth2L is actually recorded. Define f_L as the smallest positive odd magnitude whose minus forward accelerated orbit first contacts the cycle {5,7} at vertex5 after exactly2L steps. Define g_L as the smallest positive odd magnitude whose minus forward orbit first reaches1 in exactly2L−1 steps. These are exactly the minima for the first and second reference branches respectively. The second identification uses the fact that the formal first incoming edge to reference2 becomes the final actual odd minus edge to1, with one extra power of2; for the lengths here its odd source is >=11.

The exact finite scan gives the following rows (f,g; extra accelerated depth h; total-exponent prefix lower bound C):

    L=10: 3169, 485; 12; 40
    L=11: 1409, 857; 13; 44
    L=12: 1253,1535; 15; 48
    L=13: 4455,1365; 15; 51
    L=14: 3961,2401; 17; 55
    L=15: 1761,2135; 17; 58
    L=16: 6261,1921; 17; 61

The minima are computed by increasing odd magnitude until each first-hit condition has a witness, checking all smaller candidates. No assumption about eventual termination is needed: it suffices to inspect the first32 forward steps.

Set K_L=G_L min(f_L/5,g_L/6). For L>=10, G_L>3/2, so the two bounds in section1 give x+1>=K_L(y+1), by using respectively 4G_L−5>0 and (4G_L/6−1)>0. Define h as the largest integer with (3/2)^h<=K_L. This gives the listed h and proves exclusion through accelerated depths

    32,35,39,41,45,47,49.

The *original* total exponent cost to reach depth2L has the lower bound

    C=3L + min(ceil(log_2(4 f_L G_L/5)),
                ceil(log_2(2 g_L G_L/3))).

The factor4 in the first branch restores the first exponent, which had been decreased by2. Any possible smaller endpoint must extend beyond the certified depth2L+h, requiring at least h+1 further positive exponents. Thus no immediate-fresh smaller endpoint has total exponent <=C+h. These exact certified shortcut inverse length bounds, for L10,...,16, are

    52,57,63,66,72,75,78.

This in particular excludes every such competitor with shortcut inverse length<=40 on all seven original scales. This statement counts complete accelerated odd inverse edges, with total exponent the number of shortcut edges; it does not assert the same for a terminal partial even edge.

## 3. Independent finite replay (Node.js, BigInt)

```js
const lengths=[20,22,24,26,28,30,32],fs={},gs={};
for(let n=9;Object.keys(fs).length<7||Object.keys(gs).length<7;n+=2){
  if(n>6261) throw Error("unexpected missing minimum");
  let x=BigInt(n);
  for(let t=1;t<=32;t++){
    let u=3n*x-1n;
    while(!(u&1n))u>>=1n;
    x=u;
    if(x===1n){let r=t+1;
      if(lengths.includes(r)&&!gs[r])gs[r]=n;
      break;
    }
    if(x===5n||x===7n){
      if(x===5n&&lengths.includes(t)&&!fs[t])fs[t]=n;
      break;
    }
  }
}
let out=[];
for(let L=10;L<=16;L++){
  let f=BigInt(fs[2*L]),g=BigInt(gs[2*L]);
  let N=9n**BigInt(4*L),D=8n**BigInt(4*L)*BigInt(L+1);
  let [a,b]=6n*f<=5n*g?[f,5n]:[g,6n];
  let h=0;
  while(3n**BigInt(4*(h+1))*D*b**4n <=
        2n**BigInt(4*(h+1))*N*a**4n)h++;
  function tceil(a,b){
    let t=0;
    while(2n**BigInt(4*t)*D*b**4n<N*a**4n)t++;
    return t;
  }
  let C=3*L+Math.min(tceil(4n*f,5n),tceil(2n*g,3n));
  out.push([L,Number(f),Number(g),h,C,2*L+h,C+h]);
}
const expected=[[10,3169,485,12,40,32,52],[11,1409,857,13,44,35,57],
 [12,1253,1535,15,48,39,63],[13,4455,1365,15,51,41,66],
 [14,3961,2401,17,55,45,72],[15,1761,2135,17,58,47,75],
 [16,6261,1921,17,61,49,78]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("replay");
console.log(out);
```

All inequalities in the replay are integer fourth-power comparisons, so the exponents are not rounded from floating logarithms.

## Scope

These are uniform all-exponent immediate-fresh exclusion certificates for one signed 110 ascent family and its actual cooled vertex. Shared-prefix rivals can appear by depth2L+2 as shown in the companion; this is why the first-edge mark is essential. None of these results excludes arbitrarily long reverse competitors, tracks all other possible meetings, or proves positive forward convergence.
