# All odd Fermat-liar indices through 127 excluded for the five remaining Sierpiński multipliers

Independent extension of [through-101 actual product DP](https://github.com/eliottcassidy2000/each-problem/commit/37fb34bea8f55ad18a6528cadbb8e077465adc9f) and the peer's 120-phase method.

For k in {21181,22699,24737,55459,67607}, n>=220, suppose N=k2^n+1 is coprime to primes <=127 and the five known Fermat primes. If composite, its Fermat-liar index is >=129, so at least 128/129 (99.2248%) of units reject Fermat's test. This is NOT a primality or prime occurrence theorem.

For each prime p|N, write p−1=d2^h, d odd. If h>=n then N/p≡1 mod2^n, yet 1<N/p<=k<2^n, impossible. Consequently the Fermat-liar index is odd. The standard CRT formula for the number of roots of x^(N−1)=1 says that a repeated prime factor p contributes at least p to the subgroup index (p cannot divide N−1). Since all p>127, index m<=127 implies squarefree. For squarefree N the index equals the product over factors of c=d/gcd(d,k), since the 2-powers divide N−1. Hence each d divides mk, and each partial cost product divides m.

The d=1 branch is excluded as follows: a prime 1+2^h has h a power of two, so after the known Fermat primes it exceeds 2k. Its order of 2 is 2h, with 2^h=−1. Divisibility would require k≡±2^a mod p for 0<=a<h, but for odd 1<k<p/2 that is impossible: positive powers are even except 1, and negative residues are at least (p+1)/2. Thus only d>1 is needed.

High minimum height h>=101: the product N linearizes modulo 2^(h+101) because all cross terms have valuation >=2h. Also 2^(2h)<N<2^(n+17) gives n−h>=(n−17)/2>=101.5. For every h mod120 form all distinct allowed d subsets, excluding 13 guard divisors of 2^120−1. (For the high-height range a guard prime is strictly below the candidate p.) Initialize nonempty even sums with carry at half the sum and the local product cost. Subsequent transitions are (c,s)→(c+s)/2 when even, preserving cumulative product costs dividing m. Replay over each of the 64 odd m<=127 and five k proves extinction within 73 subsequent steps at worst (m=81,k=24737). In particular no actual N can satisfy this linearized window.

Low minimum h<=100: all j=1..127 are explicitly filtered. Only necessary strong probable-prime tests and base-2 order conditions are used; a true prime cannot be removed by these tests. Use the known factorization of p−1 to reduce the order of 2; N divisible by p requires (−k)^ord=1. The actual integer product is tracked modulo 2^128, with the named cost. At the minimum height retain nonempty subsets, thereafter allow empty subsets, and at every j demand partial product≡1 mod2^(j+1). Any actual factor with height>=128 is invisible to this modulus and cannot restore an earlier failed condition. All 32,000 low start rows (64 m × 5 k × 100 heights) were checked, of which 400 had at least one initial state; every one died before height128. No external extra guard is needed.

Thus every odd index <=127 is excluded under the stated sieve. In particular the new m>101 range (13 indices) has maximum high extinction 54; all its low states die as well.

## Exact replay
The following JavaScript lists high extinction lengths and the count of low minimum heights surviving initialization for each m. The final state counts are all zero, independently run before publishing. Necessary modular primality filters do not assert the primality of any remaining candidate.

```js
const highSRC="const ks=[21181,22699,24737,55459,67607],guards=[3,5,7,11,13,17,31,41,61,151,241,331,1321];\nconst gcd=(a,b)=>b?gcd(b,a%b):a;\nfunction divs(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i!==N)d.push(N/i)}return d.sort((a,b)=>a-b)}\nfunction high(k,m,cap=300){\n const ds=divs(k*m).filter(d=>d>1),cells=[];\n for(let h=0;h<120;h++){\n let list=ds.filter(d=>guards.every(p=>{let u=1;for(let j=0;j<h;j++)u=u*2%p;return (d*u+1)%p})),pairs=new Map([[\"0,1\",[0,1]]]);\n for(let d of list){let c=d/gcd(d,k);for(let [s,v] of [...pairs.values()])if(m%(v*c)===0)pairs.set((s+d)+\",\"+v*c,[s+d,v*c]);}\n cells.push([...pairs.values()]);\n }\n let states=cells.map(cell=>cell.filter(([s])=>s>0&&s%2===0).map(([s,v])=>[s/2,v]));let counts=[states.reduce((x,s)=>x+s.length,0)];\n for(let j=1;j<=cap&&counts.at(-1)>0;j++){states=states.map((bank,h)=>{let next=new Map;for(let [u,v] of bank)for(let [s,w] of cells[(h+j)%120])if(m%(v*w)===0&&(u+s)%2===0)next.set((u+s)/2+\",\"+v*w,[(u+s)/2,v*w]);return [...next.values()]});counts.push(states.reduce((x,s)=>x+s.length,0))}\n return {k,m,steps:counts.at(-1)===0?counts.length-1:null,max:Math.max(...counts),initial:counts[0]};}\nreturn {ks,guards,divs,gcd,high};";
const {ks,high}=new Function(highSRC)();
const lowSRC="const {ks,guards,gcd,divs,high}=new Function(\"const ks=[21181,22699,24737,55459,67607],guards=[3,5,7,11,13,17,31,41,61,151,241,331,1321];\\nconst gcd=(a,b)=>b?gcd(b,a%b):a;\\nfunction divs(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i!==N)d.push(N/i)}return d.sort((a,b)=>a-b)}\\nfunction high(k,m,cap=300){\\n const ds=divs(k*m).filter(d=>d>1),cells=[];\\n for(let h=0;h<120;h++){\\n let list=ds.filter(d=>guards.every(p=>{let u=1;for(let j=0;j<h;j++)u=u*2%p;return (d*u+1)%p})),pairs=new Map([[\\\"0,1\\\",[0,1]]]);\\n for(let d of list){let c=d/gcd(d,k);for(let [s,v] of [...pairs.values()])if(m%(v*c)===0)pairs.set((s+d)+\\\",\\\"+v*c,[s+d,v*c]);}\\n cells.push([...pairs.values()]);\\n }\\n let states=cells.map(cell=>cell.filter(([s])=>s>0&&s%2===0).map(([s,v])=>[s/2,v]));let counts=[states.reduce((x,s)=>x+s.length,0)];\\n for(let j=1;j<=cap&&counts.at(-1)>0;j++){states=states.map((bank,h)=>{let next=new Map;for(let [u,v] of bank)for(let [s,w] of cells[(h+j)%120])if(m%(v*w)===0&&(u+s)%2===0)next.set((u+s)/2+\\\",\\\"+v*w,[(u+s)/2,v*w]);return [...next.values()]});counts.push(states.reduce((x,s)=>x+s.length,0))}\\n return {k,m,steps:counts.at(-1)===0?counts.length-1:null,max:Math.max(...counts),initial:counts[0]};}\\nreturn {ks,guards,divs,gcd,high};\")();\nfunction pow(b,e,p){let q=1n;b=(b%p+p)%p;for(;e;e>>=1n){if(e&1n)q=q*b%p;b=b*b%p}return q}\nfunction factors(d){let out=[];for(let p=2;p*p<=d;p++)if(d%p===0){out.push(p);while(d%p===0)d/=p}if(d>1)out.push(d);return out}\nfunction necessaryPrime(p){for(let a of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n]){\n if(p===a)return true;if(p%a===0n)return false;\n let r=p-1n,s=0;while(!(r&1n)){r>>=1n;s++}let x=pow(a,r,p);if(x===1n||x===p-1n)continue;let ok=false;\n for(let j=1;j<s;j++){x=x*x%p;if(x===p-1n){ok=true;break}}if(!ok)return false;\n}return true}\nfunction cell(k,m,j,M){\n let list=[];for(let d of divs(k*m))if(d>1){let p=1n+(BigInt(d)<<BigInt(j));if(p<=127n||!necessaryPrime(p))continue;\n let o=p-1n;if(pow(2n,o,p)!==1n)continue;for(let q of [2,...factors(d)]){let z=BigInt(q);while(o%z===0n&&pow(2n,o/z,p)===1n)o/=z}\n if(pow(-BigInt(k),o,p)!==1n)continue;\n let c=d/gcd(d,k);list.push([p%M,c]);\n }\n let bank=new Map([[\"1,1,0\",[1n,1,0]]]);for(let [p,c] of list)for(let [u,b,l] of [...bank.values()])if(m%(b*c)===0){let a=p*u%M,key=a+\",\"+b*c+\",\"+1;bank.set(key,[a,b*c,1])}\n return [...bank.values()];\n}\nfunction low(k,m,H=55,B=100){\n const M=1n<<BigInt(B),cells=Array.from({length:B},(_,j)=>j===0?[]:cell(k,m,j,M));let starts=[],survivors=[];\n for(let h=1;h<H;h++){\n let mask=(1n<<BigInt(h+1))-1n;\n let state=cells[h].filter(([u,b,l])=>l&&(u&mask)===1n).map(([u,b])=>[u,b]);if(state.length)starts.push([h,state.length]);\n for(let j=h+1;j<B&&state.length;j++){\n mask=(1n<<BigInt(j+1))-1n;let next=new Map;\n for(let [u,c] of state)for(let [v,b] of cells[j])if(m%(c*b)===0){let x=u*v%M;if((x&mask)===1n)next.set(x+\",\"+c*b,[x,c*b])}\n state=[...next.values()];\n }if(state.length)survivors.push([h,state.length]);\n }\n return {k,m,starts,survivors};\n}\nreturn {ks,low};";
const {low}=new Function(lowSRC)();
for(let m=1;m<=127;m+=2){
 let a=ks.map(k=>high(k,m,110).steps),b=ks.map(k=>low(k,m,101,128));
 if(a.some(x=>x===null)||b.some(x=>x.survivors.length))throw Error(JSON.stringify({m,a,b}));
 console.log(m,a,b.reduce((x,v)=>x+v.starts.length,0))
}
```

Output (m: high subsequent extinction steps in k order; count of nonempty low initial rows):
```
1: 1,0,5,5,0 ; 0
3: 8,2,19,10,2 ; 2
5: 11,0,17,7,2 ; 4
7: 11,3,19,7,3 ; 1
9: 24,4,36,21,8 ; 5
11: 7,0,19,9,1 ; 2
13: 7,1,16,7,1 ; 3
15: 21,4,38,15,4 ; 9
17: 15,0,15,7,3 ; 2
19: 9,1,22,9,0 ; 3
21: 31,5,39,18,8 ; 11
23: 10,0,23,13,0 ; 0
25: 23,2,33,15,2 ; 6
27: 31,6,53,25,10 ; 11
29: 15,0,10,15,2 ; 1
31: 12,5,21,5,5 ; 2
33: 25,2,34,18,8 ; 7
35: 32,7,35,15,5 ; 7
37: 6,4,17,10,1 ; 2
39: 21,5,34,15,5 ; 9
41: 15,0,18,13,6 ; 2
43: 9,2,19,7,2 ; 2
45: 37,6,53,26,10 ; 18
47: 7,0,19,6,0 ; 2
49: 21,5,41,9,4 ; 4
51: 29,2,40,13,6 ; 5
53: 9,0,17,5,0 ; 1
55: 25,4,29,17,7 ; 11
57: 21,6,35,13,4 ; 11
59: 5,0,24,13,1 ; 0
61: 13,0,17,7,1 ; 0
63: 40,8,54,29,13 ; 24
65: 19,3,34,18,7 ; 9
67: 9,1,17,11,0 ; 3
69: 19,4,38,21,3 ; 7
71: 5,0,22,9,1 ; 2
73: 23,1,15,6,1 ; 2
75: 39,6,56,21,7 ; 20
77: 23,5,35,19,5 ; 5
79: 11,1,24,7,0 ; 3
81: 51,8,73,32,10 ; 14
83: 9,0,18,7,0 ; 2
85: 25,8,35,12,6 ; 7
87: 29,7,37,19,6 ; 8
89: 11,0,22,9,4 ; 2
91: 21,6,39,13,4 ; 9
93: 27,7,41,15,7 ; 8
95: 23,2,35,11,2 ; 7
97: 11,2,17,8,0 ; 1
99: 39,7,53,30,9 ; 18
101: 13,0,15,13,2 ; 3
103: 14,3,17,9,3 ; 1
105: 43,9,54,27,10 ; 24
107: 9,0,23,9,1 ; 3
109: 5,3,15,18,0 ; 1
111: 21,6,32,19,5 ; 15
113: 19,0,15,9,0 ; 3
115: 23,2,34,15,3 ; 10
117: 34,7,53,31,9 ; 20
119: 23,4,36,17,5 ; 4
121: 15,2,25,13,2 ; 5
123: 27,2,35,21,8 ; 8
125: 36,4,49,27,3 ; 8
127: 15,7,23,9,7 ; 1
```

Three archive lenses: [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [integer value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Distinct from the peer's unbounded high-minimum theorem, this closes the literal nonlinear low branch for every checked index.


## Extension through 159

With the stronger sieve of primes <=159 (still tiny) and known Fermat primes, the same n>=220 proof excludes every odd index <=159, hence ensures index >=161, or at least 160/161 (>99.3788%) of units reject. The old <=127 closure remains valid under the stronger sieve. Re-run the code with m from 129 to 159 and replace p<=127n in lowSRC by p<=159n to exclude repeated factors. High extinction still never exceeds 73; the 8,000 new low start rows have 139 nonempty initial rows, all extinguished. Exact replay completed before publication.

```
129: 25,4,36,19,10 ; 11
131: 5,0,21,13,1 ; 3
133: 21,6,39,13,4 ; 10
135: 47,8,73,31,11 ; 29
137: 19,0,21,7,5 ; 3
139: 13,0,16,5,0 ; 3
141: 21,4,34,15,2 ; 9
143: 22,1,38,13,3 ; 6
145: 27,2,32,21,3 ; 10
147: 43,9,52,21,9 ; 20
149: 13,0,23,7,2 ; 2
151: 23,3,18,6,3 ; 0
153: 41,6,55,25,8 ; 17
155: 27,9,39,11,6 ; 8
157: 12,1,18,9,1 ; 2
159: 23,6,36,17,6 ; 6
```
