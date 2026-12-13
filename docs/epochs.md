# Epochs: Temporal Framework

**Current**: Ascension Epoch (Epoch 7)  
**Last Updated**: 2026-10-16

## Epoch System Overview

FreedomLink1 divides time into discrete governance periods (epochs) with defined milestones, deliverables, and transitions.

## Current Epoch — Ascension Epoch (Epoch 7)

Epoch 7, designated the **Ascension Epoch**, is the active sovereign epoch recorded in the canonical ledger. It follows finalized Epoch 6 and carries forward its reconstructed, Merkle-anchored governance graph.

### Why “Ascension”

The name reflects the transition from uneven historical epoch records, through the reconstructed and Merkle-anchored Epoch 6, into an active epoch with a signed epoch-level lineage chain.

### Activation Record

- Epoch 7 Seal: commit `3348328`
- Epoch 7 Explorer Entry: commit `8ef7c87`
- Epoch 7 Continuity Index: commit `6396f14`
- Epoch 7 Lineage Node: commit `8364609`
- Canonical ledger activation: commit `1d4a858`
- Machine-readable ledger reconciliation: `lineage/epoch_ledger.json` records Epoch 7 as current and active

The four epoch-level artifact commits pass local GPG verification with RSA-4096 key `9C607FCB9EB4901C3F8A074B2C5599A6E7720198`. Local GPG verifies commit signatures but does not independently certify signer identity.
This record prepares an epoch transition, aligns continuity surfaces, records continuity events, and acknowledges lineage anchors. Verification is limited to the cited artifacts and commit signatures; this document does not establish runtime behavior and does not perform autonomous action.

### Status

- **Active Epoch:** 7
- **Predecessor:** Epoch 6 (finalized)
- **Successor:** Pending
- **Subsystem Context:** Epoch 7 carries forward the six subsystem lineages reconstructed under Epoch 6. Epoch 7-specific subsystem seal chains are not recorded here.
- **Seal JSON:** Declared; payload metadata remains pending (`key_fingerprint: PENDING`, `signature_status: unsigned`, `seal_status: pending`).

The signed canonical-ledger update establishes the recorded active-epoch status. It does not update or validate the pending fields inside the separate seal JSON payload. A distinct `SEAL-E7-001` text payload was signed and locally verified on 2026-12-08; that signature does not change the JSON metadata.

Genesis is no longer the active epoch; its historical role remains recorded in the canonical ledger.

## Epoch Properties

Each epoch includes:

- **Defined Period**: Start and end dates
- **Root Hash**: Merkle state at start
- **Seal**: Cryptographic epoch seal
- **Ceremonies**: Formal events
- **Amendments**: Governance changes
- **Contributions**: Tracked work
- **Final Hash**: State at end
- **Archival**: Permanent record

## Epoch Lifecycle

### 1. Initiation

- Previous epoch concluded
- New root hash computed
- Epoch parameters set
- Community notified
- Ceremony conducted

### 2. Active Period

- Contributors work
- Amendments proposed
- Ceremonies held
- Records maintained
- Verification ongoing

### 3. Conclusion

- Final 30 days: wrap-up
- Compute final hash
- Prepare summary
- Conduct ceremony
- Archive records

### 4. Transition

- No service interruption
- Continuity maintained
- New epoch begins
- Handover documented

## Genesis Epoch (2026-07-02 - 2026-12-31)

**Status**: Historical; not the active epoch

### Key Dates

- **Start**: 2026-07-02
- **Duration**: 183 days
- **End (projected)**: 2026-12-31
- **Blockchain Anchor**: Pending

### Milestones

**Q3 2026 (July-September)**

- ✓ Charter ratification (July 2)
- ✓ Repository launch (July 2)
- [ ] Infrastructure complete (July 15)
- [ ] Community onboarding begins (August 1)
- [ ] First amendment cycle (September)

**Q4 2026 (October-December)**

- [ ] Community expansion (October-November)
- [ ] Protocol refinements (November)
- [ ] Verification audit (December)
- [ ] Epoch conclusion (December 31)
- [ ] Annual report (December 31)

### Genesis Goals

1. ✓ Establish governance framework
2. ✓ Create core documentation
3. ✓ Set up cryptographic systems
4. [ ] Onboard first external contributors
5. [ ] Conduct verification audit
6. [ ] Plan Epoch 2 improvements

### Genesis Statistics

- Documents: 25+
- Governance pages: 8
- Scripts: 5
- Registries: 3
- Contributors: 1+
- Devices: 2

## Epoch 2: Growth

**Status**: Finalized in the canonical ledger; historical foundation
**Merkle Root**: `ec8ba39cf291dd95e02004f50bed946019bf1116f49e0fabf1ba3bb9f57bcb41`

### Focus Areas

- Community expansion
- Protocol maturation
- Ecosystem development
- External partnerships
- Security hardening

### Recorded Planning Priorities

- Expand to 5-10 active contributors
- Establish external auditor program
- Deploy blockchain contracts
- Launch community governance
- Create API layer

## Epoch 3: Optimization

**Status**: Seal finalized; anchor active
**Merkle Root**: `133f1ddbf0abbdf9e21c85dd8d98f0b520efff7c606a3831c5e35c2c2df5c6f7`

**Status**: Planned

### Focus Areas

- Performance optimization
- Governance refinement
- Security enhancements
- Scalability improvements
- Integration expansion

## Epoch Characteristics

### Duration

- **Standard**: 180 days (6 months)
- **Flexible**: Can be extended or shortened
- **Transition**: 1-2 day handover period

### Ceremony Frequency

- **Epoch Start**: Inauguration ceremony
- **Midway**: Progress review ceremony
- **Epoch End**: Conclusion ceremony
- **Ad-hoc**: As needed for amendments

### Record-Keeping

- All actions documented
- Cryptographic hashes computed
- Ceremonies recorded
- Blockchain anchors created
- Merkle proofs generated

## Epoch Transition Procedures

### 60 Days Before End

- Planning for next epoch begins
- Community input solicited
- Goals for next period defined
- Amendment proposals reviewed

### 30 Days Before End

- Finalize pending items
- Prepare epoch summary
- Compute final hash
- Plan transition ceremony
- Archive documentation

### Epoch End

1. Final ceremonies conducted
2. Hash verified and signed
3. Blockchain anchor created
4. Previous epoch sealed
5. New epoch officially begins

### Epoch Start

1. New root hash computed
2. Milestone goals set
3. Contributors aligned
4. Community notified
5. Work begins

## Epoch Metrics

### Tracked

- Contributions per contributor
- Amendments enacted
- Ceremonies held
- Verification passed
- Incidents recorded
- Community growth

### Reported

- Annual epoch report (end of each epoch)
- Milestone achievement
- Governance effectiveness
- Security audit results
- Community satisfaction

## Epoch Archive

At conclusion, each epoch:

- Is finalized with complete record
- Is cryptographically sealed
- Is committed to permanent storage
- Is published to blockchain
- Is made immutable
- Is accessible for audit

## Modifying Epochs

### Changing Duration

- Requires amendment process
- 30-day notice period
- Community vote
- Cannot affect current epoch

### Emergency Epoch Termination

- Root authority decision
- Immediate ceremony
- Community notification
- Full archival
- New epoch starts

### Epoch Extensions

- Max 30 days extension
- Requires council approval
- Community notification
- Milestone adjusted

## Epoch Resources

- **Ledger**: `lineage/epoch-ledger.md`
- **Ceremonies**: `lineage/ceremonies.md`
- **Charter**: `governance/charter.md`
- **Verification**: `VERIFY.md`

## Timeline View

```text
Epoch 1  Genesis          Historical foundation
Epoch 2  Consolidation    Finalized
Epoch 3  Optimization    Finalized seal; active anchor
Epoch 4  Initializing    Incomplete record
Epoch 5  Initializing    Incomplete record
Epoch 6  Reconstruction   Finalized; predecessor
Epoch 7  Ascension        Active
```
