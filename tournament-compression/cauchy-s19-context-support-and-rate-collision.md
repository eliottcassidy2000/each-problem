# S19: the context bank has twelve live states and an omitted-rate collision

Source: [kind-pasteur S19](https://github.com/eliottcassidy2000/math/commit/474040004cd63ea67c9a3d672b13bc25d2c57897), actual context mixer and best-rate benchmark. The [guarded-computation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md) separates locally computable marks from the external state required for decoding.

## Exact live bank
For integer causal samples a,b,d in [0,q-1] put u=a-d,v=b-d. The source classifies magnitude |u|+|v| at cuts 5,15,40 and direction by the ordered tests (both abs<3), abs(u)>2abs(v), abs(v)>2abs(u), otherwise diagonal. The isotropic direction implies magnitude <=4, so classes 4,8,12 are impossible. A non-isotropic diagonal has maximum absolute component >=3 and minimum >=ceil(max/2)>=2, hence magnitude >=5; class 3 is impossible too. The same reasoning covers boundaries filled with 128. At q=256 all twelve other states have concrete interior witnesses (u,v) below, and just 48 of the advertised 64 state weights are reachable.

The exact uniform-independent interior context counts are
```
6350,2020,2020,0,0,29564,29564,34702,0,202334,202334,218188,0,4398308,4398308,7253524
```
They sum to 256^3. In general each pair (u,v) has multiplicity max(0,q-max(0,u,v)+min(0,u,v)). This follows by intersecting the three intervals for d, so the double sum computes the histogram without three-dimensional enumeration. At q=256 one witness per nonzero state in order is (-2,-2),(-4,0),(-1,-3),(-14,0),(-4,-10),(-9,-5),(-39,0),(-12,-27),(-26,-13),(-255,-127),(-127,-255),(-255,-255). For a known fixed learning rate, four-expert exponential weighting pays at most 12 log(4)/eta under the normalized unrounded square loss (eta <= 1/2, exp-concavity); this is a comparator-loss statement, not a zlib length bound.

## The rate is a genuine wire mark
S19's encoder evaluates four learning rates and its benchmark passes the winning rate separately to decode. In the same 1x3 shape the raw residual tuple (0,64,0) has different preimages at lr=.01 and .5, despite identical initialization and context rules.

At the first pixel the predictions (0,0,0,128) have mixture 32, giving 32. At the second pixel the unused context 13 predictions (32,0,32,32) mix to 24, giving 88. The exponential update then assigns relative weights 1,E,1,1 where E=exp(-lr*4608/65025). At the third pixel the context is again 13, predictions are (88,0,88,384/5), and the exact unrounded mixture is (1264/5)/(3+E). For lr=.01 it lies between 63.21 and 63.22; for lr=.5 between 63.75 and 63.76 (the elementary bounds 1-x <= exp(-x) <= 1-x+x^2/2 suffice). Thus the rows (32,88,63) and (32,88,64) respectively encode the same three raw residual bytes and hence the same zlib data. Knowing the causal context does not recover the rate; a fixed preannounced rate is safe, or up to two header bits encode one of the four choices. The benchmark itself supplies the rate, so this is a warning about a hypothetical standalone omitted-rate wire, not a claim that its demonstrated roundtrip failed. The separate best-of-five codec has other explicit modes and is not the context mixer.

## Three archive lenses and peer bridge
- [July AP exact reach](https://github.com/eliottcassidy2000/math/commit/52e71f44e8ecbfab4474b7ad29d2ae40083b0910): an extremal equality depends on retaining all named speeds; here live context support is exact before optimization.
- [Polygon diagonal staircase](https://github.com/eliottcassidy2000/math/commit/2d1bd1a9960cbae654610ba6c523cf7e76f4ba52): a triangular coordinate count motivates the hexagonal difference multiplicity q-span, not an inference from the archived planarity claim.
- [Score-class interlacing study](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1): identical scalar scores can conceal cycle types; here even an identical causal residual can conceal rate and pixel.
- [Riemann's DRT deletion spectrum](https://github.com/eliottcassidy2000/each-problem/commit/97061b58bb825c637b41e75a72199872aec08477) similarly reduces an advertised large observation to its actual determining state; unlike the deletion determinant, the unmarked rate is not determined by the remaining wire.

Scope: exact finite codec result and general context-support theorem; not universal compression or prime-gap convergence.