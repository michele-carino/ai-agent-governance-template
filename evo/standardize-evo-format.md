# Standardize Evolution File Format

## Problem Statement
Evolution files (`evo/*.md`) currently have inconsistent formats and structures. This inconsistency makes them harder to scan, prioritize, and implement. There's no standard template for capturing evolution suggestions, leading to incomplete or ambiguous proposals.

## Current Behavior
- Evolution files use various ad-hoc formats
- Some files lack clear problem statements or acceptance criteria
- No consistent structure makes comparing and prioritizing suggestions difficult
- Agents create evolution files with varying levels of detail
- No clear template for users to follow when creating evolution suggestions

## Desired Behavior
- All evolution files follow a consistent, standardized format
- Each file includes all necessary sections for evaluation and implementation
- Clear structure makes files easy to scan and prioritize
- Template ensures completeness and actionability
- Both agents and users can easily create well-structured evolution suggestions

## Proposed Solution
Adopt a standardized template for evolution files, similar to GitHub issue/feature templates:

1. **Create `evo/TEMPLATE.md`** with the standardized format
2. **Template sections**:
   - Problem Statement
   - Current Behavior
   - Desired Behavior
   - Proposed Solution
   - Alternatives Considered
   - Acceptance Criteria
   - Implementation Notes
   - Impact
   - Priority
3. **Update agent behavior** to use template when creating evolution files
4. **Migrate existing files** to the new format
5. **Update `AGENTS.md`** to reference the template

## Alternatives Considered
1. **Keep current ad-hoc format** - Rejected because inconsistency reduces usability
2. **Multiple templates for different types** (bug, feature, enhancement) - Considered but rejected for simplicity initially
3. **External issue tracker** - Rejected because evolution files should be self-contained in the repository

## Acceptance Criteria
- [ ] `evo/TEMPLATE.md` created with standardized format
- [ ] All existing evolution files migrated to new format
- [ ] `AGENTS.md` updated to reference the template
- [ ] Agents use template when creating new evolution files
- [ ] Template includes all necessary sections for complete proposals

## Implementation Notes
- Template should be flexible enough for different types of suggestions
- Migration of existing files can be gradual
- Should consider whether to make template mandatory or recommended
- May need to update agent instructions in `AGENTS.md`

## Impact
- **Files affected:** New `evo/TEMPLATE.md`, updates to existing `evo/*.md` files, updates to `AGENTS.md`
- **Dependencies:** None
- **Backward compatibility:** Yes - existing files can be migrated gradually

## Priority
High - Standardization improves usability and effectiveness of evolution tracking