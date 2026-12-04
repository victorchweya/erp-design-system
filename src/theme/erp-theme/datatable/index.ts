export const root = {
    transitionDuration: '{transition.duration}'
};

export const header = {
    background: '{content.background}',
    borderColor: '{datatable.border.color}',
    color: '{content.color}',
    borderWidth: '0 0 1px 0',
    padding: '{spacing.3} {spacing.4}',
    sm: {
        padding: '{spacing.3}'
    },
    lg: {
        padding: '{spacing.4} {spacing.5}'
    }
};

export const headerCell = {
    background: '{content.background}',
    hoverBackground: '{content.hover.background}',
    selectedBackground: '{highlight.background}',
    borderColor: '{datatable.border.color}',
    color: '{content.color}',
    hoverColor: '{content.hover.color}',
    selectedColor: '{highlight.color}',
    gap: '{spacing.2}',
    padding: '{spacing.3} {spacing.4}',
    focusRing: {
        width: '{focus.ring.width}',
        style: '{focus.ring.style}',
        color: '{focus.ring.color}',
        offset: '-1px',
        shadow: '{focus.ring.shadow}'
    },
    sm: {
        padding: '{spacing.1.5} {spacing.2}'
    },
    lg: {
        padding: '{spacing.4} {spacing.5}'
    }
};

export const columnTitle = {
    fontSize: '{font.size.sm}',
    fontWeight: '{font.weight.medium}'
};

export const row = {
    background: '{content.background}',
    hoverBackground: '{content.hover.background}',
    selectedBackground: '{highlight.background}',
    color: '{content.color}',
    hoverColor: '{content.hover.color}',
    selectedColor: '{highlight.color}',
    focusRing: {
        width: '{focus.ring.width}',
        style: '{focus.ring.style}',
        color: '{focus.ring.color}',
        offset: '-1px',
        shadow: '{focus.ring.shadow}'
    }
};

export const bodyCell = {
    fontSize: '{font.size.sm}',
    borderColor: '{datatable.border.color}',
    padding: '{spacing.3} {spacing.4}',
    sm: {
        padding: '{spacing.1.5} {spacing.2}'
    },
    lg: {
        padding: '{spacing.4} {spacing.5}'
    }
};

export const footerCell = {
    background: '{content.background}',
    borderColor: '{datatable.border.color}',
    color: '{content.color}',
    padding: '{spacing.3} {spacing.4}',
    sm: {
        padding: '{spacing.1.5} {spacing.2}'
    },
    lg: {
        padding: '{spacing.4} {spacing.5}'
    }
};

export const columnFooter = {
    fontSize: '{font.size.sm}',
    fontWeight: '{font.weight.medium}'
};

export const footer = {
    background: '{content.background}',
    borderColor: '{datatable.border.color}',
    color: '{content.color}',
    borderWidth: '0 0 1px 0',
    padding: '{spacing.3} {spacing.4}',
    sm: {
        padding: '{spacing.1.5} {spacing.2}'
    },
    lg: {
        padding: '{spacing.4} {spacing.5}'
    }
};

export const dropPoint = {
    color: '{primary.color}'
};

export const columnResizer = {
    width: '0.5rem'
};

export const resizeIndicator = {
    width: '1px',
    color: '{primary.color}'
};

export const sortIcon = {
    color: '{text.muted.color}',
    hoverColor: '{text.hover.muted.color}',
    size: '0.875rem'
};

export const loadingIcon = {
    size: '2rem'
};

export const rowToggleButton = {
    hoverBackground: '{content.hover.background}',
    selectedHoverBackground: '{content.background}',
    color: '{text.muted.color}',
    hoverColor: '{text.color}',
    selectedHoverColor: '{primary.color}',
    size: '1.75rem',
    borderRadius: '50%',
    focusRing: {
        width: '{focus.ring.width}',
        style: '{focus.ring.style}',
        color: '{focus.ring.color}',
        offset: '{focus.ring.offset}',
        shadow: '{focus.ring.shadow}'
    }
};

export const filter = {
    inlineGap: '0.5rem',
    overlaySelect: {
        background: '{overlay.select.background}',
        borderColor: '{overlay.select.border.color}',
        borderRadius: '{overlay.select.border.radius}',
        color: '{overlay.select.color}',
        shadow: '{overlay.select.shadow}'
    },
    overlayPopover: {
        background: '{overlay.popover.background}',
        borderColor: '{overlay.popover.border.color}',
        borderRadius: '{overlay.popover.border.radius}',
        color: '{overlay.popover.color}',
        shadow: '{overlay.popover.shadow}',
        padding: '{overlay.popover.padding}',
        gap: '{spacing.2}'
    },
    rule: {
        borderColor: '{content.border.color}'
    },
    constraintList: {
        padding: '{list.padding}',
        gap: '{list.gap}'
    },
    constraint: {
        focusBackground: '{list.option.focus.background}',
        selectedBackground: '{list.option.selected.background}',
        selectedFocusBackground: '{list.option.selected.focus.background}',
        color: '{list.option.color}',
        focusColor: '{list.option.focus.color}',
        selectedColor: '{list.option.selected.color}',
        selectedFocusColor: '{list.option.selected.focus.color}',
        separator: {
            borderColor: '{content.border.color}'
        },
        padding: '{list.option.padding}',
        borderRadius: '{list.option.border.radius}'
    }
};

export const paginatorTop = {
    borderColor: '{datatable.border.color}',
    borderWidth: '0 0 1px 0'
};

export const paginatorBottom = {
    borderColor: '{datatable.border.color}',
    borderWidth: '0 0 1px 0'
};

export const colorScheme = {
    light: {
        root: {
            borderColor: '{content.border.color}'
        },
        headerCell: {
            background: '{surface.50}',
            hoverBackground: '{surface.100}'
        },
        row: {
            stripedBackground: '{surface.50}'
        },
        bodyCell: {
            selectedBorderColor: '{primary.100}'
        }
    },
    dark: {
        root: {
            borderColor: '{surface.800}'
        },
        headerCell: {
            background: '{surface.800}',
            hoverBackground: '{surface.700}'
        },
        row: {
            stripedBackground: '{surface.950}'
        },
        bodyCell: {
            selectedBorderColor: '{primary.900}'
        }
    }
};

export const css = /*css*/ `
    .p-datatable {
        font-size: dt('font.size.sm');
        border-radius: dt('border.radius.lg');
        overflow: clip;
    }

    .p-datatable.p-datatable-sm {
        border-radius: dt('border.radius.md');
    }

    /* Override legacy per-cell underline utilities without changing focus indicators. */
    .p-datatable-table a,
    .p-datatable-table .p-button-link .p-button-label {
        text-decoration: none !important;
    }

    .p-datatable .p-datatable-header-cell.text-right > .p-datatable-column-header-content {
        justify-content: flex-end;
    }

    /* Paint the frame above cell backgrounds to keep rounded corners continuous. */
    .p-datatable::after {
        content: '';
        position: absolute;
        inset: 0;
        border: 1px solid dt('datatable.border.color');
        border-radius: inherit;
        pointer-events: none;
        z-index: 2;
    }

    /* The expanded area is a note panel (Cream); a nested table inside it keeps its own surface. */
    .p-datatable .p-datatable-tbody > tr.p-datatable-row-expansion,
    .p-datatable.p-datatable-hoverable .p-datatable-tbody > tr.p-datatable-row-expansion:hover {
        background: dt('note.background');
    }

    .p-datatable-mask.p-overlay-mask {
        --px-mask-background: light-dark(rgba(255,255,255,0.5),rgba(0,0,0,0.3));
    }
`;

export default {
    root,
    header,
    headerCell,
    columnTitle,
    row,
    bodyCell,
    footerCell,
    columnFooter,
    footer,
    dropPoint,
    columnResizer,
    resizeIndicator,
    sortIcon,
    loadingIcon,
    rowToggleButton,
    filter,
    paginatorTop,
    paginatorBottom,
    colorScheme,
    css
};
