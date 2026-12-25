# Transfer 492 — a nine-site zero inclusion needs the middle root

Source [KPS S47's proposed i*-injectivity and relative Euler dichotomy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66973-L66999). We tested the scope immediately above [the 14 endpoint cones](https://github.com/eliottcassidy2000/each-problem/commit/38d0aff73cdba7e5a52bbf7c0325b2d6d476bfed) and [the independent all-position census](https://github.com/eliottcassidy2000/each-problem/commit/9aa7c0bfdcb0267311227caf79a3bd930b0f5e8d).

## Exact counterexample

Take the nine-vertex tournament with outgoing bit rows
```
152,389,81,454,426,15,307,100,165
```
and delete root 8. The child score list is (3,3,3,4,4,4,4,3), and root beats {0,2,5,7}; the score gap from transfer 487 is −1. Thus this zero inclusion disproves the all-order score-upper-set extrapolation. Both H3 groups are ℤ, and the inclusion is zero, proved with complete integral unit pivots:
```
parent (A3,D3): 450,299
parent (A4,D4,F4,F4+outer): 1240,1037,887,955
child (A3,D3): 270,188
child (A4,D4,F4): 618,532,451
```
The absolute ranks give β3(parent)=β3(child)=1 and the four-stack formula gives 1037−955−532+451=1. Unit pivots make all relevant rank statements valid over every field, and the integral groups are free.

The prefix cycles have rank14 and prefix boundaries rank14, as do suffix cycles/boundaries. Thus no endpoint-only cone can kill the primitive class, even allowing arbitrary old 4-chains. This is not merely a failure of a particular representative.

## All root-position masks, with and without old columns

Number positions 0 through 4. A mask of allowed positions, with unrestricted old 4-chains, kills the unique child class iff it contains position 2. Complete unit-pivot elimination of both raw stacks for all 32 masks establishes this in every characteristic. Here are the two ranks and the kernel rank:
```
0 532 451 0
1 646 565 0
2 654 573 0
3 760 679 0
4 623 541 1
5 737 655 1
6 732 650 1
7 837 755 1
8 645 564 0
9 759 678 0
10 767 686 0
11 873 792 0
12 721 639 1
13 835 753 1
14 830 748 1
15 935 853 1
16 643 562 0
17 757 676 0
18 765 684 0
19 871 790 0
20 734 652 1
21 848 766 1
22 843 761 1
23 948 866 1
24 747 666 0
25 861 780 0
26 869 788 0
27 975 894 0
28 823 741 1
29 937 855 1
30 932 850 1
31 1037 955 1
```
An actual signed primitive uses 23 root-middle columns and 67 old columns (90 total) to fill a primitive 30-term child cycle. Both are explicitly given below.

If old columns are forbidden, the criterion changes: a position mask kills the class iff it contains *all of positions 0,1,2*. To compute this, retain only columns through the root at allowed positions, solve the kernel of their forbidden and through-root rows by signed unit pivots, and reduce each resulting old boundary modulo the entire child's raw D4. For the 16 masks containing position2, the number of fundamental kernel chains and those with nonzero residual are:
```
4 2 0
5 16 0
6 7 0
7 29 1
12 13 0
13 27 0
14 20 0
15 42 1
20 16 0
21 30 0
22 21 0
23 43 1
28 35 0
29 49 0
30 42 0
31 64 1
```
Masks lacking position2 cannot kill even with old columns, so they cannot kill without them. A single nonzero residual in each successful minimum mask has gcd 1 in the free residual lattice. The mask {0,1,2} has a particularly short 31-column primitive whose boundary is an integral primitive 31-term child cycle. The verified unit lattice bases also show that failures are zero over every field. The difference between these two mask laws is precisely the old-column cancellation that the order-eight examples did not need.

Signed witness: middle plus old
```
[["0,7,6,5,1",1],["1,7,2,6,5",-1],["0,7,2,6,5",1],["1,2,0,4,5",-1],["0,3,2,6,5",-1],["0,3,6,5,1",-1],["3,6,1,0,7",-1],["2,6,1,0,7",1],["4,7,6,1,0",-1],["0,4,7,6,1",1],["3,2,6,0,4",1],["0,3,2,6,4",1],["3,7,6,1,0",1],["0,3,7,6,1",-1],["2,4,1,0,7",-1],["4,3,1,2,0",1],["0,4,3,1,2",-1],["4,3,2,6,0",1],["0,4,3,2,6",-1],["4,1,2,6,0",-1],["0,4,1,2,6",1],["3,1,2,6,0",1],["0,3,1,2,6",-1],["4,1,7,6,0",1],["0,4,1,7,6",-1],["3,1,7,6,0",-1],["0,3,1,7,6",1],["4,1,8,7,2",1],["0,4,8,7,2",1],["3,1,8,7,2",-1],["0,3,8,7,2",-1],["4,1,8,0,7",1],["2,4,8,0,7",1],["3,1,8,0,7",-1],["3,6,8,0,7",1],["2,6,8,0,7",-1],["1,7,2,6,4",1],["0,7,2,6,4",-1],["4,1,8,5,0",1],["2,4,8,5,0",1],["3,1,8,5,0",-1],["3,6,8,5,0",1],["2,6,8,5,0",-1],["3,6,8,7,5",1],["0,3,8,7,5",1],["2,6,8,7,5",-1],["2,4,8,7,5",1],["0,4,8,7,5",-1],["3,6,0,7,5",-1],["2,6,0,7,5",1],["1,2,0,7,5",1],["3,1,0,7,5",1],["3,1,7,6,5",1],["0,3,7,6,5",1],["3,1,2,6,5",-1],["3,1,7,2,6",1],["0,3,7,2,6",1],["3,6,0,4,5",1],["0,3,6,4,5",-1],["2,6,0,4,5",-1],["1,2,6,4,5",1],["1,7,6,4,5",-1],["0,7,6,4,5",1],["3,1,7,5,0",1],["4,1,7,5,0",-1],["3,1,0,4,5",-1],["3,1,2,4,5",1],["0,3,2,4,5",1],["1,7,2,4,5",1],["0,7,2,4,5",-1],["4,1,8,5,2",-1],["0,4,8,5,2",-1],["3,1,8,5,2",1],["0,3,8,5,2",1],["3,1,7,5,2",-1],["0,3,7,5,2",-1],["4,1,7,5,2",1],["0,4,7,5,2",1],["4,3,6,1,0",1],["0,4,3,6,1",-1],["4,7,5,1,0",1],["0,4,7,5,1",-1],["1,0,4,7,5",1],["2,4,5,1,0",1],["1,2,4,7,5",-1],["3,1,2,0,4",1],["3,7,5,1,0",-1],["0,3,7,5,1",1],["3,6,5,1,0",1],["2,6,5,1,0",-1]]
```
boundary:
```
[["7,6,5,1",1],["0,7,5,1",1],["0,7,6,1",-1],["2,6,5,1",-1],["1,2,6,5",-1],["1,7,2,6",1],["0,7,2,6",-1],["1,7,6,5",1],["1,0,7,5",1],["2,4,5,1",1],["0,4,5,1",-1],["1,0,4,5",-1],["1,2,4,5",1],["0,3,2,6",1],["0,3,6,1",1],["3,6,1,7",1],["0,3,1,7",1],["2,6,1,7",-1],["2,4,1,7",1],["0,4,1,7",-1],["1,0,4,7",1],["1,2,4,7",-1],["3,6,0,7",-1],["2,6,0,7",1],["1,2,0,7",1],["3,1,0,7",1],["3,2,6,0",1],["3,1,2,0",1],["3,1,7,2",1],["0,3,7,2",1]]
```
Signed witness: through-only positions 0,1,2
```
[["8,7,6,5,1",1],["1,8,2,6,5",1],["8,2,6,5,1",-1],["8,2,4,5,1",1],["1,8,2,4,5",-1],["8,0,4,5,1",-1],["1,8,0,4,5",1],["8,0,7,5,1",1],["1,8,0,7,5",-1],["1,8,7,6,5",-1],["8,5,3,6,1",-1],["8,0,3,6,1",1],["8,0,7,6,1",-1],["8,5,2,6,1",1],["8,5,2,4,1",-1],["6,8,5,2,4",1],["6,1,8,2,4",1],["6,1,8,0,4",-1],["6,8,5,0,4",-1],["8,5,0,4,1",1],["8,5,0,3,1",-1],["8,5,3,2,6",-1],["6,8,5,3,2",1],["6,8,0,3,2",-1],["6,8,0,7,2",1],["6,1,8,7,2",1],["6,1,8,0,7",1],["6,8,5,0,3",1],["8,0,3,2,6",1],["8,0,7,2,6",-1],["1,8,7,2,6",-1]]
```
boundary:
```
[["7,6,5,1",1],["1,2,6,5",-1],["2,6,5,1",-1],["2,4,5,1",1],["1,2,4,5",1],["0,4,5,1",-1],["1,0,4,5",-1],["0,7,5,1",1],["1,0,7,5",1],["1,7,6,5",1],["5,3,6,1",-1],["0,3,6,1",1],["0,7,6,1",-1],["5,2,6,1",1],["5,2,4,1",-1],["6,5,2,4",-1],["6,1,2,4",1],["6,1,0,4",-1],["6,5,0,4",1],["5,0,4,1",1],["5,0,3,1",-1],["5,3,2,6",-1],["6,5,3,2",-1],["6,0,3,2",1],["6,0,7,2",-1],["6,1,7,2",1],["6,1,0,7",1],["6,5,0,3",-1],["0,3,2,6",1],["0,7,2,6",-1],["1,7,2,6",1]]
```

## Two additional irregular-port examples

Using the fixed-child archive search, 2,237 nonupper port extensions were inspected across previous eight-site failures until the third such zero map. The other two have gap −2, and still have prefix cones (10/9 and17/16 prefix cycle/boundary ranks). Both have integral rank-one parent and child and zero inclusion. Their total row masks and raw ranks are:
```
{"A":[152,389,209,454,426,15,307,96,165],"unit":[[438,300,0,0],[1188,1018,881,946],[260,188,0,0],[582,512,441,441]],"gap":-2}
{"A":[152,133,209,454,426,15,307,96,167],"unit":[[426,292,0,0],[1136,972,839,900],[260,188,0,0],[582,512,441,441]],"gap":-2}
```
This is a finite search for counterexamples, not an exhaustive nine-vertex classification.

## Replays

The middle-position raw stack checker (unit pivots, exact integer overflow guard):
```js
function unitMask(A,drop,mask,old){let n=A.length,D=new Map(),N=new Map;function add(x,k,v){let z=(x.get(k)||0)+v;if(!Number.isSafeInteger(z))throw Error("overflow");if(z)x.set(k,z);else x.delete(k)}function ins(M,x){for(let[k,b]of M){let a=x.get(k)||0;if(a)for(let[j,v]of b)add(x,j,-a*v)}if(!x.size)return;let z=[...x].find(([k,v])=>Math.abs(v)===1);if(!z)throw Error("nonunit");if(z[1]<0)for(let[k,v]of x)x.set(k,-v);M.set(z[0],x)}function gen(a=[],seen=0){if(a.length===5){let i=a.indexOf(drop);if(i<0?!old:!(mask>>i&1))return;let x=new Map,y=new Map;for(let j=0;j<5;j++){let b=a.filter((_,i)=>i!==j),k=b.join(","),v=j%2?-1:1;add(x,k,v);if(b.includes(drop)||b.some((w,i)=>i&&!A[b[i-1]][w]))add(y,k,v)}ins(D,x);ins(N,y);return}for(let w=0;w<n;w++)if(!(seen>>w&1)&&(!a.length||A[a.at(-1)][w]))gen([...a,w],seen|1<<w)}gen();return [D.size,N.size]}
```
The through-only primitive test:
```js
function throughImage(A,drop,mask){let n=A.length,D=new Map(),F=new Map(),good=[];function add(x,k,v){let z=(x.get(k)||0)+v;if(!Number.isSafeInteger(z))throw Error("overflow");if(z)x.set(k,z);else x.delete(k)}function bd(a){let x=new Map;for(let j=0;j<a.length;j++)add(x,a.filter((_,i)=>i!==j).join(","),j%2?-1:1);return x}function red(M,x,c){for(let[j,b]of M){let v=x.get(j)||0;if(v){for(let[k,a]of b.x)add(x,k,-v*a);if(c)for(let[k,a]of b.c)add(c,k,-v*a)}}}function ins(M,x,c){red(M,x,c);if(!x.size)return false;let z=[...x].find(([k,v])=>Math.abs(v)===1);if(!z)throw Error("nonunit");if(z[1]===-1){for(let[k,v]of x)x.set(k,-v);if(c)for(let[k,v]of c)c.set(k,-v)}M.set(z[0],{x,c});return true}function gen(a=[],seen=0){if(a.length===5){let i=a.indexOf(drop);if(i<0){ins(D,bd(a),null);return}if(!(mask>>i&1))return;let x=bd(a),f=new Map,c=new Map([[a.join(","),1]]);for(let[k,v]of x){let b=k.split(",").map(Number);if(b.includes(drop)||b.some((w,i)=>i&&!A[b[i-1]][w]))f.set(k,v)}if(!ins(F,f,c))good.push(c);return}for(let w=0;w<n;w++)if(!(seen>>w&1)&&(!a.length||A[a.at(-1)][w]))gen([...a,w],seen|1<<w)}gen();let best=null,nonzero=0;for(let c of good){let z=new Map;for(let[k,v]of c)for(let[j,a]of bd(k.split(",").map(Number)))add(z,j,v*a);let r=new Map(z);red(D,r,null);let gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),g=0;for(let v of r.values())g=gcd(g,v);if(g)nonzero++;if(g===1&&(!best||c.size<best.chain.length))best={chain:[...c],cycle:[...z],residual:[...r]}}return {nonzero,cycles:good.length,best}}
```
The explicit target reduction used for the middle/old witness:
```js
function primitive(A,drop,mask,old,target){let n=A.length,B=new Map;function add(x,k,v){let z=(x.get(k)||0)+v;if(!Number.isSafeInteger(z))throw Error("overflow");if(z)x.set(k,z);else x.delete(k)}function bd(a){let x=new Map;for(let j=0;j<a.length;j++)add(x,a.filter((_,i)=>i!==j).join(","),j%2?-1:1);return x}function red(x,c){for(let[j,b] of B){let v=x.get(j)||0;if(v){for(let[k,a] of b.x)add(x,k,-v*a);for(let[k,a] of b.c)add(c,k,-v*a)}}}function visit(a=[],seen=0){if(a.length===5){let i=a.indexOf(drop);if(i<0?!old:!(mask>>i&1))return;let x=bd(a),c=new Map([[a.join(","),1]]);red(x,c);if(!x.size)return;let z=[...x].find(([k,v])=>Math.abs(v)===1);if(!z)throw Error("nonunit");if(z[1]===-1){for(let[k,v] of x)x.set(k,-v);for(let[k,v] of c)c.set(k,-v)}B.set(z[0],{x,c});return}for(let w=0;w<n;w++)if(!(seen>>w&1)&&(!a.length||A[a.at(-1)][w]))visit([...a,w],seen|1<<w)}visit();let T=new Map(target),c=new Map();red(T,c);for(let[k,v]of c)c.set(k,-v);return {rem:T.size,chain:[...c],rank:B.size}}
```

## Archive and peer links
- [Tower comparison across domains](https://github.com/eliottcassidy2000/math/commit/e153c5379bc859af42de03f032e61d63b7a22cd1) keeps observer effects distinct from actual state transport.
- [Marked deletion derivative / LRC atlas](https://github.com/eliottcassidy2000/math/commit/fd9c87ff40e9670e159a3d22c1835e7cbb3ffb6f) suggests retaining the chosen coordinate, here the root's position.
- [D4 triality motif](https://github.com/eliottcassidy2000/math/commit/0283b396f19398a22523ce9a042749d2840a74ba): three required slots arise here by an exact support law, not a Lie-theoretic equivalence.
- [Parmenides' 14 pure cone census](https://github.com/eliottcassidy2000/each-problem/commit/9aa7c0bfdcb0267311227caf79a3bd930b0f5e8d) has a single endpoint bit for every order-eight board in that scope. This nine-site board instead has a unique necessary interior bit and a strictly stronger through-only constraint.

No general relative H3 bound or higher-order classification follows. The explicit nine-site counterexample resolves the question of whether the finite cone law and upper-set necessity can be extrapolated.
