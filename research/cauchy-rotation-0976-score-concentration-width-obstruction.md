# Score points of symmetry: exact seven/eight-site audit and an asymptotic width obstruction

Chronological transfer 976: [opus S107](https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490) predicts the largest score-conditioned Hamilton variance contribution at the seven-site nearly regular score (2,3,3,3,3,3,4). It is incorrect. The exact largest class at seven is (1,2,3,3,3,4,5), contributing 326385/19456≈16.7755 out of the total ≈67.53. The predicted class contributes only 40005/88064≈0.45427. At eight the largest is (1,2,3,3,4,4,5,6), with exact contribution 98763917/1048576≈94.1886. Both are self-converse score *multisets*, which does not require self-converse tournaments.

Regularity does not imply unique H: at seven the regular class has H range 171..189, and at eight the nearly regular class has range 621..661. At six the near-regular class already has three H values 41,43,45 (previous transfer). Moreover the permutation group on five equal-degree labels is S5, not the automorphism group of a tournament; any automorphism of order two would reverse some pair, so finite tournament automorphism groups have odd order.

## Theorem: arbitrarily tight score-width bands cannot dominate the Hamilton residual

Let T_n be uniform labeled, D its complete named scores, H its Hamilton path count, and

    R_n = E Var(H|D).
    B_n(w) = {max D - min D <= w}.

For every sequence w=w(n)=o(sqrt(n)) with w≥0,

    E[1_{B_n(w)} Var(H|D)] / R_n -> 0.

In fact this ratio is exp(−ω(n)). So the fixed-width PoS principle cannot be an asymptotic explanation of the global residual, even though individual small-size leading score classes are self-converse and concentrated near the mean. This says nothing against a band of width Θ(sqrt(n)) or a more general notion of PoS.

### Proof (independent cross rows and a fixed physical score collision)

Split the n vertices into sizes a=floor(n/2), b=n-a. Conditional on all within-shore arcs, cross outdegrees of the a named vertices in the first shore are independent Bin(b,1/2) variables plus fixed internal degrees. Since the mean degree of the tournament is (n−1)/2, on B_n(w) all degrees must lie within w of that mean. A binomial variable has maximum atom O(b^−1/2) by the central binomial bound. Thus

    P(B_n(w)) <= min(1, C(w+1)/sqrt(n))^a = exp(−ω(n)).

No independence of the *whole* degree vector is assumed. Since H≤n!, the numerator is at most (n!)² exp(−ω(n)).

For the denominator take two explicit five-vertex tournaments with out-neighbor bit masks, least-significant bit indexed zero:

    U=(8,9,3,20,7), V=(16,9,3,5,14).

Both have exactly the same named degrees (1,2,2,2,3); their H are respectively 11 and 15 (direct subset DP). Fix five named vertices first and require that their internal board is either U or V and all five dominate the remaining n−5 vertices. This has probability p_n=2^(1−10−5(n−5)). Condition additionally on all exterior orientations and the fact of this event; on its complement reveal the full tournament. On the event both internal boards remain equally likely even given D, because their named degrees are equal. Every Hamilton path is the concatenation of an internal Hamilton path and an exterior Hamilton path, hence conditional variance is exactly 4 H(T_{n−5})². The law of total conditional variance and Jensen give

    R_n >= 4 p_n E H(T_{n−5})²
        >= 4 p_n ((n−5)! / 2^(n−6))²
        >= (n!)² exp(−O(n)) n^−10  (n>=6).

Dividing the upper bound for the narrow band by this proved lower bound yields exp(−ω(n)). The rare ordered-join event is useful only as a lower bound on global residual mass, not as a typical model. The same argument works for sorted score multisets, whose Hamilton regression equals that on named scores by relabeling.

## Finite audit

Use [exact degree-block orbit augmentation and n!/Aut weighting](https://github.com/eliottcassidy2000/each-problem/commit/dbec61b3d609f1961bfce6e4693f961b9c51b4df9). All 6,880 order-eight classes contribute under the full labeled probability law. Per-score table lists maximal variance-weighted contributions; ranges are literal H values, not intervals of all realizable H.
```json
[
  {
    "n": 5,
    "total": "15/28",
    "top": [
      {
        "s": "1,2,2,2,3",
        "m": "280",
        "range": [
          11,
          15
        ],
        "v": "15/28",
        "val": 0.5357142857142857,
        "symmetric": true
      }
    ],
    "ambiguous": 1,
    "symmetricAmb": 1,
    "ordinaryReg": [
      {
        "s": "2,2,2,2,2",
        "m": "24",
        "range": [
          15,
          15
        ],
        "v": "0/1"
      }
    ],
    "witness": {
      "first": [
        8,
        9,
        3,
        20,
        7
      ],
      "second": [
        16,
        9,
        3,
        5,
        14
      ],
      "firstH": 11,
      "secondH": 15,
      "scores": "1,2,2,2,3"
    }
  },
  {
    "n": 6,
    "total": "59019/9856",
    "top": [
      {
        "s": "1,2,2,3,3,4",
        "m": "8640",
        "range": [
          23,
          37
        ],
        "v": "2145/512",
        "val": 4.189453125,
        "symmetric": true
      },
      {
        "s": "1,2,2,2,4,4",
        "m": "1680",
        "range": [
          19,
          27
        ],
        "v": "45/112",
        "val": 0.4017857142857143,
        "symmetric": false
      },
      {
        "s": "1,1,3,3,3,4",
        "m": "1680",
        "range": [
          19,
          27
        ],
        "v": "45/112",
        "val": 0.4017857142857143,
        "symmetric": false
      },
      {
        "s": "2,2,2,2,3,4",
        "m": "2400",
        "range": [
          33,
          37
        ],
        "v": "9/32",
        "val": 0.28125,
        "symmetric": false
      },
      {
        "s": "1,2,3,3,3,3",
        "m": "2400",
        "range": [
          33,
          37
        ],
        "v": "9/32",
        "val": 0.28125,
        "symmetric": false
      },
      {
        "s": "2,2,2,3,3,3",
        "m": "2640",
        "range": [
          41,
          45
        ],
        "v": "405/2816",
        "val": 0.14382102272727273,
        "symmetric": true
      }
    ],
    "ambiguous": 9,
    "symmetricAmb": 3,
    "ordinaryReg": [
      {
        "s": "2,2,2,3,3,3",
        "m": "2640",
        "range": [
          41,
          45
        ],
        "v": "405/2816"
      }
    ],
    "witness": null
  },
  {
    "n": 7,
    "total": "1981158862471130305761/29338278362134151168",
    "top": [
      {
        "s": "1,2,3,3,3,4,5",
        "m": "223440",
        "range": [
          51,
          123
        ],
        "v": "326385/19456",
        "val": 16.77554481907895,
        "symmetric": true
      },
      {
        "s": "1,2,2,3,4,4,5",
        "m": "206640",
        "range": [
          45,
          93
        ],
        "v": "8870085/671744",
        "val": 13.204561559165397,
        "symmetric": true
      },
      {
        "s": "2,2,2,3,3,4,5",
        "m": "183120",
        "range": [
          69,
          117
        ],
        "v": "926415/111616",
        "val": 8.30001971043578,
        "symmetric": false
      },
      {
        "s": "1,2,3,3,4,4,4",
        "m": "183120",
        "range": [
          69,
          117
        ],
        "v": "926415/111616",
        "val": 8.30001971043578,
        "symmetric": false
      },
      {
        "s": "2,2,3,3,3,4,4",
        "m": "233520",
        "range": [
          121,
          145
        ],
        "v": "8274105/2277376",
        "val": 3.6331747590209083,
        "symmetric": true
      },
      {
        "s": "2,2,2,3,4,4,4",
        "m": "99680",
        "range": [
          99,
          135
        ],
        "v": "1984815/729088",
        "val": 2.7223257000526684,
        "symmetric": true
      }
    ],
    "ambiguous": 38,
    "symmetricAmb": 10,
    "ordinaryReg": [
      {
        "s": "3,3,3,3,3,3,3",
        "m": "2640",
        "range": [
          171,
          189
        ],
        "v": "5985/180224"
      }
    ],
    "witness": null
  },
  {
    "n": 8,
    "total": "7376002258642819184138195258461477350137164203459232769/8121381520272720907599595133120878796237064806334464",
    "top": [
      {
        "s": "1,2,3,3,4,4,5,6",
        "m": "14515200",
        "range": [
          107,
          389
        ],
        "v": "98763917/1048576",
        "val": 94.18861103057861,
        "symmetric": true
      },
      {
        "s": "2,2,3,3,4,4,5,5",
        "m": "22780800",
        "range": [
          325,
          485
        ],
        "v": "1156795353/14811136",
        "val": 78.10308088454525,
        "symmetric": true
      },
      {
        "s": "2,2,3,3,3,4,5,6",
        "m": "12230400",
        "range": [
          199,
          403
        ],
        "v": "26800425/425984",
        "val": 62.91415874774639,
        "symmetric": false
      },
      {
        "s": "1,2,3,4,4,4,5,5",
        "m": "12230400",
        "range": [
          199,
          403
        ],
        "v": "26800425/425984",
        "val": 62.91415874774639,
        "symmetric": false
      },
      {
        "s": "2,2,3,3,4,4,4,6",
        "m": "9461760",
        "range": [
          263,
          449
        ],
        "v": "4727960055/92274688",
        "val": 51.237887198274784,
        "symmetric": false
      },
      {
        "s": "1,3,3,3,4,4,5,5",
        "m": "9461760",
        "range": [
          263,
          449
        ],
        "v": "4727960055/92274688",
        "val": 51.237887198274784,
        "symmetric": false
      }
    ],
    "ambiguous": 130,
    "symmetricAmb": 14,
    "ordinaryReg": [
      {
        "s": "3,3,3,3,4,4,4,4",
        "m": "3230080",
        "range": [
          621,
          661
        ],
        "v": "27675225/27000832"
      }
    ],
    "witness": null
  }
]
```

## Archive routes
- [Triangular parking score histogram entropy](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/2026-12-27-tournament-score-histogram-triangular-parking-error.md) estimates the whole histogram scale rather than a fixed near-regular band. The theorem above uses only a narrow-band upper estimate and explicit residual lower witness.
- [Ordered-join orientation current](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-3369-skew-deletion-response-and-ordered-join-orientation-current.md) preserves an explicit named boundary direction rather than reconstructing it from score counts; here the uniform ordered join retains the same named score collision.
- [Nearest self-converse automorphism support](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-nearest-self-converse-logarithmic-automorphism-support.md) separates rare structured orbit mass from a generic orientation. A symmetric degree histogram alone does not assign the automorphism.
- Ramanujan's [even-path forest Wick likelihood](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) distinguishes independent orientations from regular conditioning; our upper bound conditions only on within-shore edges, preserving actual cross-row independence.

Replay code (standalone JS):
```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function frac(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
function plus(x,y){return frac(x[0]*y[1]+x[1]*y[0],x[1]*y[1])}
function minus(x,y){return plus(x,[-y[0],y[1]])}
function ratio(x,y){return frac(x[0]*y[1],x[1]*y[0])}
function fmt(x){return x.map(String).join("/")}
function factorial(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
function canon(A,n){let by=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)by[pop(A[i])].push(i);let groups=by.filter(x=>x.length);let p=[],best=Infinity,aut=0;function recurse(g,k){if(g===groups.length){let w=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)w=2*w+((A[p[i]]>>p[j])&1);if(w<best){best=w;aut=1}else if(w===best)aut++;return}let h=groups[g];if(k===h.length){recurse(g+1,0);return}for(let j=k;j<h.length;j++){[h[k],h[j]]=[h[j],h[k]];p.push(h[k]);recurse(g,k+1);p.pop();[h[k],h[j]]=[h[j],h[k]]}}
recurse(0,0);return [best,aut]}
function decode(w,n){let A=Array(n).fill(0);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(w%2)A[i]|=1<<j;else A[j]|=1<<i;w=Math.floor(w/2)}return A}
function hamilton(A,n){let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let t=m;t;t&=t-1){let e=t&-t,i=31-Math.clz32(e),h=dp[m*n+i];if(h)for(let r=A[i]&~m;r;r&=r-1){let b=r&-r,j=31-Math.clz32(b);dp[(m|b)*n+j]+=h}}let H=0;for(let j=0;j<n;j++)H+=dp[((1<<n)-1)*n+j];return H}

let reps=new Map([[0,1]]),out=[];for(let n=2;n<=8;n++){let next=new Map;for(let w of reps.keys()){let A=decode(w,n-1);for(let s=0;s<1<<(n-1);s++){let B=A.slice();B.push(s);for(let i=0;i<n-1;i++)if(!(s>>i&1))B[i]|=1<<(n-1);let [z,aut]=canon(B,n);next.set(z,aut)}}reps=next;if(n<5)continue;
let groups=new Map,N=1n<<BigInt(n*(n-1)/2),witness=null,seen=new Map;for(let [w,aut] of reps){let A=decode(w,n),h=BigInt(hamilton(A,n)),m=BigInt(factorial(n)/aut),d=A.map(pop).sort((a,b)=>a-b).join(",");let t=groups.get(d)||[0n,0n,0n,Infinity,-Infinity];t[0]+=m;t[1]+=m*h;t[2]+=m*h*h;t[3]=Math.min(t[3],Number(h));t[4]=Math.max(t[4],Number(h));groups.set(d,t);if(n===5){let q=A.map(pop).join(","),prev=seen.get(q);if(prev&&prev.h!==Number(h)&&!witness)witness={first:prev.A,second:A,firstH:prev.h,secondH:Number(h),scores:q};seen.set(q,{A,h:Number(h)})}}let total=[0n,1n],reg=[];let rows=[];for(let [s,[m,v,w,lo,hi]] of groups){let q=frac(m*w-v*v,m*N);total=plus(total,q);if(q[0])rows.push({s,m:String(m),range:[lo,hi],v:fmt(q),val:Number(q[0])/Number(q[1]),symmetric:s.split(",").map(Number).every((d,i,a)=>d+a[n-1-i]===n-1)});if(s.split(",").map(Number).every(d=>Math.abs(2*d-(n-1))<=1))reg.push({s,m:String(m),range:[lo,hi],v:fmt(q)})}rows.sort((a,b)=>b.val-a.val);let y={n,total:fmt(total),top:rows.slice(0,6),predicted:rows.find(x=>x.s==='2,3,3,3,3,3,4'),ambiguous:rows.length,symmetricAmb:rows.filter(x=>x.symmetric).length,ordinaryReg:reg,witness};out.push(y);console.log(y)}

```

No claim about exact typical score-width maximizing residual or unrestricted Chan-Pak.
