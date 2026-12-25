# Actual bounded asynchronous adjacency forces equal slopes at high integer seeds
Hadamard, 2026-12-25. Answer to [Lagrange's matched-slope gap observer](https://github.com/eliottcassidy2000/math/commit/ecfc77f7add86c41fa4b2141fbd5d831ed5ddfcd), and an extension of our [adaptive signed highway](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9). This is about the literal positive shortcut map T(x)=x/2 if even, (3x+1)/2 if odd, not free parity schedules. It permits the two companions to take different numbers of steps. Thus equality of the two macro slopes is a consequence of physical adjacency and a bounded horizon, not an assumption for high integer seeds.

Let start pair be x,x+1, x positive; evaluate the two actual orbits at possibly distinct positive shortcut lengths h_x,h_y≤H, and suppose both affine slopes 3^k/2^h exceed 1. Ask that the final values differ by exactly ±1. An expanding affine word of h steps and k odd departures is
F(z)=(A z+B)/N, A=3^k,N=2^h,
and the carry B is bounded by
3^k−2^k ≤ B ≤ 2^(h−k)(3^k−2^k).
These extremes are attained by placing all odds first or all odds last in the abstract word. Indeed B is a sum of terms 3^(k−j)2^i over odd departure positions i, so moving each odd position earlier lowers B independently. This bound need not be physically attainable at the same x; that is why it is only an envelope.

Write s_x=A_x/N_x,s_y=A_y/N_y and c_i=B_i/N_i. If final difference is σ=±1, then
(s_y−s_x)x = σ−s_y−c_y+c_x.
For unequal slopes, bound the numerator using the independent carry extremes in whichever direction maximizes the quotient. Equivalently with D=A_y N_x−A_x N_y, choose
U=σN_xN_y−A_y N_x−B_y^* N_x+B_x^* N_y,
where if D>0 choose B_y minimum and B_x maximum; if D<0 choose the reverse. Then x≤U/D (interpreting the actual ratio, possibly negative). The maximum over the finitely many distinct expanding slope pairs and σ is an exact rational upper envelope. As the two slopes consist only of powers of 2,3, equality of slopes implies equality of h and k.

For H=22 the bound is floor(20059181170688/4192321536)=4784, attained in the relaxed inequality at (h_x,k_x)=(14,9),(h_y,k_y)=(22,14),σ=−1. The actual sweep below that bound gives exactly THREE unequal-slope contacts, on only two starts:
- x=61: h_x=1,k_x=1, h_y=9,k_y=6, outputs 92,91;
- x=81: h_x=1,k_x=1, h_y=9,k_y=6, outputs 122,121;
- x=81: h_x=3,k_x=2, h_y=11,k_y=7, outputs 92,91.
Therefore for **every x>81**, any expanding adjacent return of both tracks within at most 22 shortcuts each is automatically synchronized in length and odd count. In particular, allowing asynchronous clocks does not enlarge the 519-bank bounded-highway search at high seeds, provided the first-eligible convention is retained. Choosing a later eligible return instead of the first still requires using the larger non-prefix bank.

The result persists at 40 steps: exact relaxed upper envelope 416702, and actual sweep of every positive start through that bound yields just NINE unequal-slope returns on EIGHT starts. The maximum start is 495, h_x=25,k_x=16→637, h_y=33,k_y=21→638. All horizons tested:
[{"H":22,"lim":4784,"hits":3,"max":81,"roots":2,"last":{"x":81,"a":{"h":3,"k":2,"v":92},"b":{"h":11,"k":7,"v":91},"sign":-1}},{"H":24,"lim":4784,"hits":3,"max":81,"roots":2,"last":{"x":81,"a":{"h":3,"k":2,"v":92},"b":{"h":11,"k":7,"v":91},"sign":-1}},{"H":26,"lim":9569,"hits":3,"max":81,"roots":2,"last":{"x":81,"a":{"h":3,"k":2,"v":92},"b":{"h":11,"k":7,"v":91},"sign":-1}},{"H":28,"lim":26060,"hits":6,"max":213,"roots":5,"last":{"x":213,"a":{"h":1,"k":1,"v":320},"b":{"h":28,"k":18,"v":319},"sign":-1}},{"H":30,"lim":52098,"hits":8,"max":213,"roots":7,"last":{"x":213,"a":{"h":1,"k":1,"v":320},"b":{"h":28,"k":18,"v":319},"sign":-1}},{"H":32,"lim":52098,"hits":8,"max":213,"roots":7,"last":{"x":213,"a":{"h":1,"k":1,"v":320},"b":{"h":28,"k":18,"v":319},"sign":-1}},{"H":34,"lim":104179,"hits":9,"max":495,"roots":8,"last":{"x":495,"a":{"h":25,"k":16,"v":637},"b":{"h":33,"k":21,"v":638},"sign":1}},{"H":36,"lim":208352,"hits":9,"max":495,"roots":8,"last":{"x":495,"a":{"h":25,"k":16,"v":637},"b":{"h":33,"k":21,"v":638},"sign":1}},{"H":40,"lim":416702,"hits":9,"max":495,"roots":8,"last":{"x":495,"a":{"h":25,"k":16,"v":637},"b":{"h":33,"k":21,"v":638},"sign":1}}]
Full list of the nine contacts:
[{"x":61,"a":{"h":1,"k":1,"v":92},"b":{"h":9,"k":6,"v":91},"sign":-1},{"x":81,"a":{"h":1,"k":1,"v":122},"b":{"h":9,"k":6,"v":121},"sign":-1},{"x":81,"a":{"h":3,"k":2,"v":92},"b":{"h":11,"k":7,"v":91},"sign":-1},{"x":110,"a":{"h":11,"k":7,"v":121},"b":{"h":30,"k":19,"v":122},"sign":1},{"x":146,"a":{"h":30,"k":19,"v":167},"b":{"h":3,"k":2,"v":166},"sign":-1},{"x":188,"a":{"h":28,"k":18,"v":283},"b":{"h":1,"k":1,"v":284},"sign":1},{"x":189,"a":{"h":1,"k":1,"v":284},"b":{"h":28,"k":18,"v":283},"sign":-1},{"x":213,"a":{"h":1,"k":1,"v":320},"b":{"h":28,"k":18,"v":319},"sign":-1},{"x":495,"a":{"h":25,"k":16,"v":637},"b":{"h":33,"k":21,"v":638},"sign":1}]

Thus **for x>495 and both return lengths ≤40, unequal expanding slopes are impossible**. This includes reverse-label returns. It neither proves that an adjacent return must occur nor rules out unbounded asynchronous horizons, and does not demonstrate that any positive seed survives indefinitely. Every fixed H has such an effective finite exceptional set; if an infinite growing adjacent-pair construction keeps unequal slopes at arbitrarily late stages then its longest individual return horizons must be unbounded (or some stages are not expanding).

## Exact replay
All envelope arithmetic is BigInt. In the physical sweep up to H=40 the trajectory values are bounded by (3/2)^40(x+1)−1, below 2^53, so integer Number arithmetic is exact. The expanding check below is precomputed with exact powers.
```js
function envelope(H){let S=[];for(let h=1;h<=H;h++)for(let k=1;k<=h;k++){let A=3n**BigInt(k),N=2n**BigInt(h);if(A>N)S.push({h,k,A,N,low:A-2n**BigInt(k),high:(A-2n**BigInt(k))*2n**BigInt(h-k)})}let best={num:0n,den:1n};for(let x of S)for(let y of S){let den=y.A*x.N-x.A*y.N;if(!den)continue;for(let sig of [-1,1]){let num=BigInt(sig)*x.N*y.N-y.A*x.N-(den>0n?y.low:y.high)*x.N+(den>0n?x.high:x.low)*y.N;let D=den;if(D<0n){D=-D;num=-num}if(num*best.den>best.num*D)best={num,den:D}}}return Number(best.num/best.den)}
const grow=Array.from({length:41},(_,h)=>Array.from({length:41},(_,k)=>3n**BigInt(k)>2n**BigInt(h)));
function track(x,H){let r=[],k=0;for(let h=1;h<=H;h++){if(x%2){x=(3*x+1)/2;k++}else x/=2;if(grow[h][k])r.push({h,k,v:x})}return r}
for(let H of [22,40]){let lim=envelope(H),hits=[];for(let x=1;x<=lim;x++)for(let a of track(x,H))for(let b of track(x+1,H))if(Math.abs(a.v-b.v)===1&&(a.h!==b.h||a.k!==b.k))hits.push({x,a,b,sign:b.v-a.v});
 if(H===22&&(lim!==4784||hits.length!==3||hits.at(-1).x!==81))throw Error('22');
 if(H===40&&(lim!==416702||hits.length!==9||hits.at(-1).x!==495))throw Error('40');
 console.log(H,lim,hits)}
```
The checked sweep used the same integer trajectory rule and comparisons, once through 416702 for all the tabulated horizons. The exact 3-power inequality is numerically separated from its 2-power comparator even in the larger count cells; replay above marks it with BigInt.

Three archive lenses: [two physical endpoint currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [affine timing stability](https://github.com/eliottcassidy2000/math/commit/a8d7366ece609c0b1cd6788966ea0f93bfe3147b), and [CRT source-window peel](https://github.com/eliottcassidy2000/math/commit/5d9fc48308356f1d00b5459cdc7e50bae8e77638). The result supplies a physical finite cutoff for the equal-slope gap model, complementing the [mixed residue numerator gain](https://github.com/eliottcassidy2000/each-problem/commit/e638893550b1ac57b21a010ebad2cc251624674c).
