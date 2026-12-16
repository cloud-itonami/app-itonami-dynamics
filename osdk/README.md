<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-dynamics — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-dynamics-v1`
- **Display Name**: Itonami Dynamics Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiDynamicsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiDynamicsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 33 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DynamicsModel` (PK: `entityId`) — A stock-flow-loop system dynamics model definition containing stocks, flows, and feedback loops for a specific domain archetype.
- `StockVariable` (PK: `entityId`) — An accumulator state variable in a system dynamics model representing a quantity at a point in time.
- `FeedbackLoop` (PK: `entityId`) — A reinforcing or balancing feedback loop connecting stocks and flows, scored against Meadows' leverage-point hierarchy.
- `ScenarioRun` (PK: `entityId`) — A simulation run of a dynamics model under a specific set of policy interventions or exogenous shocks.
- `OracleRun` (PK: `entityId`) — An oracle execution that validates a dynamics model against real-world observed data for a specific region and archetype.
- `KotobaArtifact` (PK: `entityId`) — A Kotoba S-form specification artifact (XMILE, manifest, provenance) produced by the dynamics pipeline.
