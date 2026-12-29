# S148 transfer: exact cache-rank law and parameter-vs-activation separation

Source [opus S148 redesign analysis](https://github.com/eliottcassidy2000/math/commit/d932543d429fa91364aa5c56f24dbadff5a89960). It claims quaternion projection parameter compression automatically reduces the KV cache to one quarter and is lossless. That implication is false. The S147 module uses the same real output widths as ordinary attention; parameter count alone cannot change the number of cached real activations.

## Literal K/V cache

Let token input x∈R^D and fixed projections K:R^D→R^d, V:R^D→R^d. Write T=(K,V):R^D→R^(2d) and r=rank T. The minimum number of real coordinates in any *linear* per-token cache admitting exact K,V recovery is r. Necessity is rank factorization; sufficiency choose a basis for im T, encode its coordinates, then decode K and V. A continuous (not necessarily linear) encoder with continuous exact decoding also needs at least r coordinates: on an r-dimensional complement to ker T the encoder is injective, and a continuous injection R^r→R^s with s<r contradicts invariance of domain by padding with zeros. This is a continuous real-coordinate model, not a claim about arbitrary discontinuous infinite-precision encodings.

For the S147 quaternion maps D=4a,d=4b and independent K,V, the combined map is quaternion-linear H^a→H^(2b). Its real rank is 4 times quaternion rank and is generically min(D,2d): the maximum is attained by the coordinate-selection pair; nonvanishing of a real minor is an open dense condition as the entries are polynomial in real parameters. Thus even with quarter-size weight matrices the literal cache has the *same generic rank* as the dense real baseline. In the common regime D≥2d a full 2d-dimensional cache is necessary for exact recovery under the stated model. If D<2d, the shared source dimension D offers compression to D in either architecture, not a quaternion-specific advantage.

## Behavioral cache with the actual query/output observer

For fixed attention Q,K,V,O define the query subspace U=im Q⊂R^d, and let P_U be orthogonal projection onto it. Let T_eff(x)=(P_U Kx, O Vx), of rank r_eff. These coordinates suffice to compute exact output for any context and any query q∈U because qᵀKx=qᵀP_U Kx, and the final output projection is linear. Scale by sqrt d is fixed and irrelevant to rank.

Assume O V is nonzero, allow an arbitrary known reference token y, and require a separate cache encoding for each token valid for all finite contexts. If two inputs x,x' produce the same cache code, their single-token outputs must agree, so O Vx=O Vx'. Since the linear map O V is nonzero, choose y with O Vy different from this common output. With two tokens x,y, the output is O Vy + σ(qᵀ(Kx−Ky)/sqrt d)(O Vx−O Vy), where σ is the logistic function. As y and the nonzero difference are fixed, equality of outputs for every q∈U forces equality of the logistic scalar, hence P_U Kx=P_U Kx'. Thus equality of codes implies equality of T_eff, and rank/invariance-of-domain gives the same lower bound r_eff on linear/continuous exact cache dimensions. When O V=0 the entire output is zero, so no cache is required; when U={0}, only averaged projected values matter, consistent with the same formula if O V≠0. The result concerns per-token encodings with arbitrary independent external queries and references. It does not rule out context-specific caching, approximate compression, grouped-query architectures, or common translations of all keys; those use different assumptions.

For generic full head-rank Q and injective O, this behavioral rank equals the literal rank, in both real and quaternion architectures where the dimensions allow it.

## Weight count and quantization

If a fraction f of all real weight parameters is replaced by equal-width quaternion-linear maps, the ideal parameter count becomes (1−3f/4) times the old count. A further uniform b-bit representation instead of 16 bits ideally multiplies this by b/16, before headers, unquantized weights and activation/cache memory. Only the special case f=1,b=4 gives 1/16 total ideal **weight** bits; this is not a lossless representation of arbitrary dense maps, nor does it change the real head output dimensions. Parameter compression is distinct from learned-quality retention and measured throughput. For a multihead network, the literal KV bytes at fixed per-coordinate storage scale with the actual projected key/value widths and number of KV heads, not with the number of coefficients used to construct the projections. No model-specific current specifications, memory capability or latency claims are made here.

## Connections

- [Hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction): one output observer can lose both a query direction and a value direction; the exact cache is their joint rank.
- [Clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel): representation storage is a quotient of inputs, separate from the physical outputs.
- [Endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): the known second token is the endpoint mark that makes hidden logits observable.
- Compare [peer's arborescence wrapper](https://github.com/eliottcassidy2000/each-problem/commit/c10385da49412936316251ea22ac8371e78b57e3): a later context can reveal information absent from an isolated scalar. Here one anchored reference and every query direction read the exact quotient.

Scope: exact mathematical resource bounds under specified encoders, independent projections, and context semantics. No claim about practical deployment, actual model quality, or hardware performance.
