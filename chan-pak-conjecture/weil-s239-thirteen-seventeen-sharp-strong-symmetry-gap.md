# S239 transfer: sharp strong thirteen- and seventeen-symmetry gaps

[Source prime-action reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session239_sequence_engines_20261110/proof_bridges/PROOF.md) proved the sharp sevenfold gap and reduces each odd prime p to mu_p and gamma_p= min_R(3H(R)+F2(R)) over p-circulants. [S240](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110) already did p=11, so the new finite calculations are p=13 and p=17.

| p | specified cyclic masks | multiplier orbits | mu_p | gamma_p |
|--:|--:|--:|--:|--:|
|13|64|6|3,669,497|87,654,177|
|17|256|16|13,478,929,757|427,097,337,957|

For a strong tournament admitting an automorphism of order p, either its order is p (one moving orbit, no fixed sites), and its H is in the corresponding raw H list below; or its H is at least gamma_p. The bound is unconditional at all ambient orders and attained by C3[R,1,1] on order p+2. In both primes the unique minimizing multiplier orbit for gamma also minimizes H. The listed minimizing connection sets are {1,7,8,9,10,11} and {2,3,9,10,11,12,13,16} respectively. These are not multiplier copies of the interval carousel; no universal extremal claim is made.

Why sharp at all orders: two or more p-orbits imply H>=mu_p²+2p by the inherited orbit floor/strong refinement, much larger than gamma. One p-orbit with fixed vertices gives a module R and a strong quotient; a triangle through the module gives an induced C3[R,1,1]. Its H is 3H(R)+F2(R). Moreover if the full strong T has any additional vertices, any such vertex belongs to a directed triangle of T, whose single-cycle packing cannot occur in the induced smaller tournament. The odd-packing formula proves strict increase (not just nondecrease), so equality at gamma forces exactly p+2 vertices and the inflated triangle. Since minimizing circulants form one multiplier orbit in each computed case, this equality class is unique up to tournament isomorphism. For the specified p-cycle plus two fixed vertices, there are exactly 2(p-1) labelled equality orientations: p-1 minimizing core masks and two orientations of the quotient triangle. This is an actual subgroup statement, not H/Aut or an assertion of full symmetry; failure of any arbitrary H values to occur is not deduced without action constraints.

## Complete multiplier table

b is the (p-1)/2-bit mask that chooses +j rather than -j for j=1..(p-1)/2. Orbit sizes under multiplication by nonzero residues are exact; this table is not presented as a general circulant isomorphism theorem. The scalar data suffice because every mask is accounted for in an explicitly enumerated multiplier orbit, and each such action is a genuine vertex relabeling.

```json
{
  "13": [
    {
      "b": 0,
      "S": [
        12,
        11,
        10,
        9,
        8,
        7
      ],
      "orbit": 12,
      "H": 3711175,
      "F": 77120394,
      "gamma": 88253919
    },
    {
      "b": 1,
      "S": [
        1,
        11,
        10,
        9,
        8,
        7
      ],
      "orbit": 12,
      "H": 3669497,
      "F": 76645686,
      "gamma": 87654177
    },
    {
      "b": 2,
      "S": [
        12,
        2,
        10,
        9,
        8,
        7
      ],
      "orbit": 12,
      "H": 3683797,
      "F": 76822590,
      "gamma": 87873981
    },
    {
      "b": 3,
      "S": [
        1,
        2,
        10,
        9,
        8,
        7
      ],
      "orbit": 12,
      "H": 3707483,
      "F": 77048634,
      "gamma": 88171083
    },
    {
      "b": 5,
      "S": [
        1,
        11,
        3,
        9,
        8,
        7
      ],
      "orbit": 4,
      "H": 3703011,
      "F": 77022738,
      "gamma": 88131771
    },
    {
      "b": 11,
      "S": [
        1,
        2,
        10,
        4,
        8,
        7
      ],
      "orbit": 12,
      "H": 3704857,
      "F": 77011818,
      "gamma": 88126389
    }
  ],
  "17": [
    {
      "b": 0,
      "S": [
        16,
        15,
        14,
        13,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13689269499,
      "F": 390553066770,
      "gamma": 431620875267
    },
    {
      "b": 1,
      "S": [
        1,
        15,
        14,
        13,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13496380733,
      "F": 386979244218,
      "gamma": 427468386417
    },
    {
      "b": 2,
      "S": [
        16,
        2,
        14,
        13,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13486964977,
      "F": 386827573074,
      "gamma": 427288468005
    },
    {
      "b": 3,
      "S": [
        1,
        2,
        14,
        13,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13491417243,
      "F": 386885470722,
      "gamma": 427359722451
    },
    {
      "b": 4,
      "S": [
        16,
        15,
        3,
        13,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13551423911,
      "F": 387990429990,
      "gamma": 428644701723
    },
    {
      "b": 5,
      "S": [
        1,
        15,
        3,
        13,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13526567225,
      "F": 387520499670,
      "gamma": 428100201345
    },
    {
      "b": 6,
      "S": [
        16,
        2,
        3,
        13,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13478929757,
      "F": 386660548686,
      "gamma": 427097337957
    },
    {
      "b": 7,
      "S": [
        1,
        2,
        3,
        13,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13627838945,
      "F": 389386977882,
      "gamma": 430270494717
    },
    {
      "b": 9,
      "S": [
        1,
        15,
        14,
        4,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13560055389,
      "F": 388141068894,
      "gamma": 428821235061
    },
    {
      "b": 11,
      "S": [
        1,
        2,
        14,
        4,
        12,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13519308361,
      "F": 387422299986,
      "gamma": 427980225069
    },
    {
      "b": 16,
      "S": [
        16,
        15,
        14,
        13,
        5,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13506158929,
      "F": 387184045326,
      "gamma": 427702522113
    },
    {
      "b": 17,
      "S": [
        1,
        15,
        14,
        13,
        5,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13544403013,
      "F": 387814415934,
      "gamma": 428447624973
    },
    {
      "b": 19,
      "S": [
        1,
        2,
        14,
        13,
        5,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13551813041,
      "F": 387973681998,
      "gamma": 428629121121
    },
    {
      "b": 25,
      "S": [
        1,
        15,
        14,
        4,
        5,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13492503135,
      "F": 386897054862,
      "gamma": 427374564267
    },
    {
      "b": 27,
      "S": [
        1,
        2,
        14,
        4,
        5,
        11,
        10,
        9
      ],
      "orbit": 16,
      "H": 13540194969,
      "F": 387773678562,
      "gamma": 428394263469
    },
    {
      "b": 41,
      "S": [
        1,
        15,
        14,
        4,
        12,
        6,
        10,
        9
      ],
      "orbit": 16,
      "H": 13507244311,
      "F": 387184502082,
      "gamma": 427706235015
    }
  ]
}
```

## Independent all-subset DP

The subset DP counts all directed Hamilton paths on each subset once by terminal vertex. Hence F2=sum_(nonempty proper S) H(S)H(complement), exactly the needed ordered two-path cover count. Safe-integer checks are enforced for every subset sum and every accumulated product; no floating-point extrapolation. All p=13 and17 values and complete multiplier orbit counts can be regenerated as follows.

```js
function steps(p,bits){let S=[];for(let j=1;j<=(p-1)/2;j++)S.push(bits>>(j-1)&1?j:p-j);return S}
function key(p,S){let b=0;for(let j=1;j<=(p-1)/2;j++)if(S.includes(j))b|=1<<(j-1);return b}
function counts(p,S){
 const N=1<<p,full=N-1,outs=Array.from({length:p},(_,i)=>S.reduce((m,d)=>m|(1<<((i+d)%p)),0)),
 D=new Float64Array(N*p),H=new Float64Array(N);
 H[0]=1;for(let i=0;i<p;i++)D[(1<<i)*p+i]=1;
 for(let s=1;s<N;s++){
  let v=s,a=0;
  while(v){
   let bit=v&-v,i=31-Math.clz32(bit),n=D[s*p+i];a+=n;
   if(n){let w=outs[i]&(~s)&full;while(w){
    let b=w&-w,j=31-Math.clz32(b);D[(s|b)*p+j]+=n;w^=b
   }}
   v^=bit
  }
  if(!Number.isSafeInteger(a))throw Error("unsafe");H[s]=a
 }
 let F=0;for(let s=1;s<full;s++){let z=H[s]*H[full^s];if(!Number.isSafeInteger(z)||!Number.isSafeInteger(F+z))throw Error("unsafeF");F+=z}
 if(!Number.isSafeInteger(3*H[full]+F))throw Error("unsafeG");
 return{H:H[full],F,gamma:3*H[full]+F}
}
for(let p of [13,17]){
 let seen=new Set(),rs=[];
 for(let b=0;b<1<<((p-1)/2);b++){
  if(seen.has(b))continue;
  let S=steps(p,b),orb=new Set();
  for(let a=1;a<p;a++)orb.add(key(p,S.map(x=>a*x%p)));
  for(let a of orb)seen.add(a);
  rs.push({b,S,orbit:orb.size,...counts(p,S)})
 }
 if(seen.size!==1<<((p-1)/2))throw Error("orbit count");
 console.log(p,rs)
}
```

Exact proof status: all-order strong gap and equality from the inherited theorem and the finite circulant certificate; Chan–Pak completeness remains open. The source remark that a higher-prime gap was open is addressed for these two primes, not all p.
