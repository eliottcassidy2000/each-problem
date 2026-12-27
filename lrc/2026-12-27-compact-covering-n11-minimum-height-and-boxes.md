# Compact covering counterexample at n=11, plus complete wider second-max boxes

2026-12-27, Ramanujan. Extends [the n=10 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/410ba5b9acd234b2ecbfa41485441c7f2072671d). Independently reconfirmed by the [literal endpoint hypergraph](https://github.com/eliottcassidy2000/each-problem/commit/9980b3ac46ebc55a20cfa2992cb5541d5b3bce74).

For n−1 distinct positive speeds, let M(V)=max_t min_{v∈V}||vt||, primitive mean gcd=1, covering mean each d=2,…,n divides some v, and compact mean largest/second-largest <n−1. The claimed threshold M≥1/(n−1) fails at **n=11**, with minimum possible height **19**, unique at that height:

    V={2,6,8,9,10,11,13,14,17,19}, M=3/31 at t=2/31.

The set is primitive, covers all required divisors, and is compact (19/17<10). This is not a counterexample to the actual lonely runner bound 1/11.

Within the entire box second-largest speed ≤20, this is one of exactly two failures; the second is

    V'={1,5,6,7,8,11,13,19,20,27}, M=3/31 at t=11/31.

Both old cores have full-height unique covering killers, even without the compactness restriction on the new largest speed.

## 1. Old-good geometry and exact ceilings

At threshold 1/10, the first nine-speed core P=V\{19} has precisely the following closed connected components on [0,1/2]:

    [1/20,9/170], [21/80,29/110], [41/130,19/60], [71/170,59/140].

There are no isolated components. The longest component has length 9/2380. A new speed K can kill a closed interval iff both endpoints lie strictly in the same danger tooth around an integer/K. Therefore K<2/(10·9/2380)=476/9, so 18≤K≤52. P itself covers every divisor. The four exact killer languages in this full-height-relevant range are

    {19,20,39}
    {19,23,34,38,42}
    {19,22,35,38,41}
    {19,31}

with intersection {19}.

For P'=V'\{27}, the old-good components are

    [21/190,9/80], [11/50,29/130], [31/70,89/200], [91/190,29/60].

Longest length1/228, cap K≤45. The missing divisor is 9, so K∈{27,36,45}. The four exact languages are {27,36,45}, {27,36}, {27,36,45}, {27}. The unique common killer is 27. These actual old-good intervals were independently checked by exact endpoint+midpoint cells.

The maxima of the two new speed sets are obtained by exact rational enumeration of t=j/(u+v), u,v∈V including u=v, and 0≤t≤1/2. Every interior maximum of the piecewise-linear lower norm envelope has one positive-slope and one negative-slope contact, hence is such a point. At t=0 the value is zero; the symmetry around 1/2 includes any maximum there via u=v and j=u. This verifies the stated 3/31 values, rather than merely strict inequality at threshold.

## 2. Exhaustive second-maximum masks

For fixed q=n−1, second maximum limit W, and allowing K≤qW−1, form the rational endpoint set

    E={0,1/2} ∪ {(qj±1)/(qv):1≤v≤qW−1, 0≤point≤1/2}.

Membership of a speed's closed good set is constant on every open consecutive E-cell. If a common good interior exists, the closure of that cell is good for every chosen speed, so a common good endpoint also exists. Conversely any good endpoint is a genuine witness. Thus bit-mask intersection on E exactly decides existence, with isolated good points automatically retained. No midpoint sampling is needed for this exact closed feasibility decision.

Enumerate every old core of size n−2 from [1,W], m=max(P), then K>m, K<qm and divisible by the LCM of all uncovered divisors 2..n. Test primality of the joint gcd and zero intersection of masks. The census:

    n  W  |E|    cores      primitive covering tails   failures
    10 20 14488   125970          3042888                  1
    11 20 18671   167960          2797986                  2
    12 20 21639   184756          2760418                  0
    13 20 27197   167960          2087938                  0
    12 24 31163  1961256         61957828                  0
    13 24 39174  2496144         52627699                  0

For n11 any lower maximum height than19 or another board at19 necessarily has second maximum ≤18, so the W20 exhaustive scan certifies global minimum and uniqueness at height19. The larger W24 negative boxes for n12/13 allow tails through263/287, complementary to the separate height64 hypergraph census; neither certifies arbitrary heights.

## 3. Reproducible exact JavaScript mask census

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function run(n,Wmax){
 const q=n-1,k=n-2,Kmax=q*Wmax-1,all=(1<<(n-1))-1;
 const map=new Map([["0/1",[0,1]],["1/2",[1,2]]]);
 for(let v=1;v<=Kmax;v++){const den=q*v;
  for(let j=0;j<=v;j++)for(const d of [-1,1]){
   let p=q*j+d;if(p<0||2*p>den)continue;
   const g=gcd(p,den),a=p/g,b=den/g;map.set(a+"/"+b,[a,b]);
  }
 }
 const pts=[...map.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 const L=pts.length,masks=[(1n<<BigInt(L))-1n],cover=[0];
 const lcms=new Int32Array(1<<(n-1));
 for(let v=1;v<=Kmax;v++){
  let c=0;for(let d=2;d<=n;d++)if(v%d===0)c|=1<<(d-2);cover.push(c);
  const s=[];let val=0,bit=0;
  for(const [a,b] of pts){const r=v*a%b;if(q*r>=b&&q*(b-r)>=b)val|=1<<bit;
   if(++bit===4){s.push(val.toString(16));val=0;bit=0;}
  }
  if(bit)s.push(val.toString(16));masks.push(BigInt("0x"+s.reverse().join("")));
 }
 lcms[0]=1;for(let m=1;m<lcms.length;m++){const b=m&-m,d=31-Math.clz32(b)+2;lcms[m]=lcm(lcms[m^b],d);}
 let count=0,tested=0,ans=[];
 function go(last,P,mask,c,g){
  if(P.length===k){
   count++;const d=lcms[all^c],max=q*last-1;if(d>max)return;
   for(let K=(Math.floor(last/d)+1)*d;K<=max;K+=d){
    if(gcd(g,K)!==1)continue;tested++;
    if(!(mask&masks[K]))ans.push([...P,K]);
   }return;
  }
  for(let v=last+1;v<=Wmax-(k-P.length)+1;v++){
   P.push(v);go(v,P,mask&masks[v],c|cover[v],gcd(g,v));P.pop();
  }
 }
 go(0,[],masks[0],0,0);
 console.log({n,Wmax,L,count,tested,ans});
}
for(const n of [10,11,12,13])run(n,20);
for(const n of [12,13])run(n,24);
```

## 4. Scope and archive

The [n9 retraction](https://github.com/eliottcassidy2000/each-problem/commit/a454e7f1b23a5e9bf2262ac66de172dd34b15644) and n10 result do not establish monotonicity in n, nor minimum-height monotonicity: heights32,30,19 are already decreasing. The [literal old-core contact geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57291-L57304) and [cover-type projection defect](https://github.com/eliottcassidy2000/math/commit/d2d3db95909b042c4350085adcf56fedcee5a658) emphasize exact interval marks, not scalar coverage. No unrestricted LRC, HYP-7355, or n12+ counterexample is claimed.
