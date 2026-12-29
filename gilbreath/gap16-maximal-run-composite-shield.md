# Gap 16: the maximal candidate prime run has a unique four-prime composite shield

The [210-wheel gap-16 extension](https://github.com/eliottcassidy2000/each-problem/commit/d487ed43df56d651b2af73631de795bcd5012bf5) gives a unique 28-vertex upward path modulo 210, starting in residue 11. It also shows that adding 16 connects the infinite 210-wheel lift as an undirected graph. Here the next prime gate already disconnects it again, and the unique longest ascending path can be made genuinely consecutive conditional on the prime-tuples conjecture.

The offsets of that path are
~~~
0,2,18,26,30,32,48,56,60,62,78,86,90,92,96,98,102,110,126,128,132,140,156,158,162,170,186,188
~~~
The 11 and 13 gates each leave a single start residue, 5 and 10 respectively. With the 210-wheel this gives x≡14921 mod 30030. Just eight unwanted intermediary positions survive this wheel: offsets 8,12,20,36,152,168,176,180. Their exact optimal small-prime coverage is:
~~~
prime   x mod p   unwanted pair blocked
29      22        36,152
37      17        20,168
41      29        12,176
43      35         8,180
~~~
These are the only primes and admissible residues that block more than one of the eight unwanted positions. Indeed any competing prime >13 must divide a positive difference of two of the eight offsets, at most 172. For each such divisor p and target offset b, x≡−b mod p is allowed iff it blocks no desired offset. The replay below verifies the exact list. Thus these four are the unique minimum number of additional prime marks that force compositeness at all eight missing positions without obstructing the desired endpoint primes. They give x≡28403860391 mod 56807720970.

Along this progression the 28 linear forms are admissible: every imposed prime misses the 28 values, and for other primes the original offset set is admissible (only primes up to 28 need a check). Every intermediate integer not on the path is composite on all sufficiently large starts. Therefore Dickson's conjecture would give infinitely many *consecutive* runs of length 28; this does not establish any such run unconditionally. An actual lower witness is the ten consecutive primes from 2213 to 2281, with gaps 8,16,2,4,8,16,2,4,8.

**Undirected next gate.** On the 2310-wheel the lifted graph has 18 finite components per period (largest 63). The lift check propagates integer coordinates within each quotient component; no nonzero edge displacement appears around a loop. It gives this size histogram:
~~~
size          2 4 9 13 19 29 40 52 55 63
multiplicity  2 2 2  2  2  2  1  1  2  2
~~~
The connected 210-wheel and the finite 2310-wheel both keep the same directed maximum 28. These are sieve-graph statements, not prime connectivity conclusions beyond the implied bounds.

~~~javascript
const O=[0,2,18,26,30,32,48,56,60,62,78,86,90,92,96,98,102,110,126,128,132,140,156,158,162,170,186,188];
const P=[2,3,5,7,11,13],safe=(x,p)=>p.every(q=>x%q);
const B=Array.from({length:189},(_,i)=>i).filter(i=>!O.includes(i)&&safe(14921+i,P));
if(String(B)!=="8,12,20,36,152,168,176,180")throw Error("unforced holes");
let hits=[];
for(let p=17;p<=172;p++){
 let prime=true;for(let j=2;j*j<=p;j++)if(p%j===0)prime=false;if(!prime)continue;
 for(let a=0;a<p;a++)if(O.every(b=>(a+b)%p)){
   const q=B.filter(b=>(a+b)%p===0);if(q.length>1)hits.push([p,a,...q]);
 }
}
if(JSON.stringify(hits)!=="[[29,22,36,152],[37,17,20,168],[41,29,12,176],[43,35,8,180]]")throw Error("shield");
let x=14921,M=30030;for(const [p,a] of hits){while(x%p!==a)x+=M;M*=p}
if(x!==28403860391||M!==56807720970)throw Error("CRT");
const W=2310,G=[-16,-8,-4,-2,2,4,8,16],seen=new Map(),hist={};
for(let i=0;i<W;i++)if(safe(i,[2,3,5,7,11])&&!seen.has(i)){
 const q=[i];seen.set(i,i);for(const u of q)for(const d of G){
  const p=seen.get(u)+d,v=(p%W+W)%W;if(!safe(v,[2,3,5,7,11]))continue;
  if(!seen.has(v)){seen.set(v,p);q.push(v)}else if(seen.get(v)!==p)throw Error("nonzero wrap");
 }
 hist[q.length]=(hist[q.length]??0)+1;
}
if(JSON.stringify(hist)!=='{"2":2,"4":2,"9":2,"13":2,"19":2,"29":2,"40":1,"52":1,"55":2,"63":2}')throw Error("components");
~~~
