# Overfull heptagons with zero- or one-odd collars

**Proved restricted inverse endpoint forest.** Let L denote a seven-shortcut word with ≤3 odd steps, B exactly four, E ≥5, Z zero. For each y>19, concatenate arbitrary tiles of either type:

* 88 consecutive L/B blocks, split into two 44-block BBB-free pieces with phase reset;
* Any two-block collar in either order, with odd counts (0,5), (0,6), (0,7), or (1,5).

Then total shifted endpoint cost over the entire legal tiling forest is <17/(y−19)^(63/64). This is a genuine enlargement of the overfull alphabet to one-odd compensation, not a claim that all Collatz histories admit these tiles. In the stronger alphabet including (1,6), the same conclusion holds with a 528-block L/B tile (12 copies of the 44-block piece) and constant 50 instead of 17.

For inverse words a then b, the composite source is (16384y−C)/p, where p=3^(o_a+o_b), C=128b_a+3^o_a b_b. Both configurations have p≤2187 and C≤263552<19(16384−2187), so shifted gain is at most p/16384. Intermediate physical states remain positive since y>19 and b_a≤2059. This endpoint calculation does not require the intermediate shifted height to be positive.

For all terminal residues mod 2187, sum weights over the two orders at their actual common terminal. The exact upper weight numerators for total odd counts 5,6,7, denominator 10^9, are 15840233,46711927,137750765; check U_o^64*16384^63≥(10^9)^64*3^(63o). The all-Z collar bank max is 216143158; adding (1,5) in either order increases it to 405375882, not the sum of separate maxima. Adding (1,6) further gives 956378942. The previous shared-lift 44-block contraction is 73178199/10^8, valid for all shifted heights >19 via the monotonic offset criterion. Thus the two aggregate tile bounds are respectively (73178199/10^8)^2+405375882/10^9<16/17 and (73178199/10^8)^12+956378942/10^9<49/50. Geometric sums yield the stated constants.

Exact replay:
```js
let w=[],N=2187,U=[0,0,0,0,0,15840233,46711927,137750765];
for(let o=5;o<=7;o++)if(BigInt(U[o])**64n*16384n**63n<1000000000n**64n*3n**BigInt(63*o))throw Error("weight");
for(let mask=0;mask<128;mask++){let b=0,o=0;for(let i=0;i<7;i++)if(mask>>i&1){b=3*b+2**i;o++}w.push({b,o,p:3**o})}
let banks=[0,1,2].map(()=>new Float64Array(N));
for(let a of w)for(let b of w){
 let l=Math.min(a.o,b.o),h=Math.max(a.o,b.o);
 if(h<5||l>1||l+h>7)continue;
 let o=l+h,p=3**o,C=128*a.b+a.p*b.b;
 if(C>=19*(16384-p))throw Error("offset");
 let y=0;while((16384*y-C)%p!==0)y++;
 for(;y<N;y+=p){if(l===0)banks[0][y]+=U[o];if(l===0||h===5)banks[1][y]+=U[o];banks[2][y]+=U[o]}
}
console.log(banks.map(a=>a.reduce((x,y)=>Math.max(x,y),0)));
let q=73178199n;
if(17n*(q**2n+405375882n*10000000n)>=16n*10n**16n)throw Error("17");
if(50n*(q**12n+956378942n*10n**87n)>=49n*10n**96n)throw Error("50");
```

Output [216143158,405375882,956378942]. With just the zero-odd collar, the original 44-block tile gives total <20/(y−19)^s. The larger collars still permit 7-odd blocks with all-even compensation; the newly included five-odd and six-odd blocks can accompany a one-odd block in either order. All endpoint multipliers increase shifted height. The sum counts tiling multiplicities, so ambiguous parses cannot invalidate the upper bound. Previous certificate: [7b6fad8c](https://github.com/eliottcassidy2000/each-problem/commit/7b6fad8c2455852bd05726387015517baa76a68b). Archive lenses: nested Kraft charges (3439be7e2d5347a04c76ef508ddca9e9e75d2917); stride-six prefix tariff (27468f6387ace8374e6b2cfac2796e8dfc808e4c); actual coupled logarithmic rails (f4227a2a079bf0f05ed44bde0d5aea2593232ccb). The missing step is physical coverage of all surviving 7/4 histories.
