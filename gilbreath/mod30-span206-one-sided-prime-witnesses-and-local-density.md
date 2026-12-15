# Span-206 mod-30 twins: one-sided realizations and the exact singular-series ratio

In the [minimum mod-30 wheel chart](https://github.com/eliottcassidy2000/math/blob/420e45730e64c5edabdb5a80d64f74c84555fddf/research/heraclitus_gilbreath_shortest_complete_sign_wheel_twins_20261215.md), the representative offset sets are A=(0,2,72,174,206) and B=(0,32,102,204,206). The fold heights are 2 and 62. Reflection in the 206 interval reverses the words and preserves each height.

An exact segmented sieve up to 2,000,000,000 found one actual consecutive window of shape A starting at 1,105,289,747 and one of reflected-A starting at 1,759,016,327, both starting at residue 17 mod 30. It found no B or reflected-B window in that range. This is not a proof of nonexistence. A separate all-shape scan found no mod-30 four-gap full-sign unequal-height pair with all endpoints at most 250,000,000.

## Exact local factor comparison

For either set use ν(p) equal to the number of its occupied residues. At every prime except 13 and 67, A and B have the same ν; for p>206 both have ν=5 automatically. At p=13 the available counts p−ν are 8 and 9, respectively; at p=67 they are 63 and 62. Thus the ratio of the two Hardy–Littlewood singular series, A/B, is exactly `(8/9)(63/62)=28/31`. The same ratios hold for the two reflected shapes. In particular, the different outcomes in the finite range are not explained by any local obstruction, and the 5-tuple singular series actually favors B.

Conditionally on the fixed-pattern [Hardy–Littlewood tuple asymptotics](https://www.uni-math.gwdg.de/wimgo/Slides/Consecutive%20primes%20-%20Vivian%20Kuperberg.pdf), the same leading ratio 28/31 holds for **consecutive** windows: each extra prime in the 201 undesignated internal positions contributes at most O(X/log⁶ X) and there are only finitely many positions. Admissible six-point patterns use the tuple asymptotic, and inadmissible patterns contribute only finitely many exceptions because some marked label must equal the local blocking prime. The union bound then removes all nonconsecutive hits at lower order. This conditional argument does not locate the first B occurrence.

## Replay for the exact ratio and the two positive witnesses

```js
function prime(n){if(n<2)return false;if(n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true;}
const A=[0,2,72,174,206], B=[0,32,102,204,206], Ar=A.map(x=>206-x).reverse();
for(const [x,O] of [[1105289747,A],[1759016327,Ar]]) {
 const R=Array.from({length:207},(_,i)=>i).filter(i=>prime(x+i));
 if(String(R)!==String(O))throw Error("prime witness");
 console.log(R.map(i=>x+i));
}
for(let p=2;p<=206;p++)if(prime(p)){
 const [a,b]=[A,B].map(O=>p-new Set(O.map(x=>x%p)).size);
 if(a!==b)console.log(p,a,b);
}
```

The finite negative sweep can be replayed by iterating prime gaps on successive sieved blocks (carrying the last prime and last three gaps) and checking only gap quadruples (2,70,102,32), (32,70,102,2), (32,102,70,2), and (2,102,70,32) respectively.
