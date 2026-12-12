export default defineAppConfig({
  ui: {
    colors: {
      primary: 'indigo',
      secondary: 'indigo',
      neutral: 'slate'
    },
    icons: {
      arrowDown: 'hugeicons:arrow-down-02',
      arrowLeft: 'hugeicons:arrow-left-02',
      arrowRight: 'hugeicons:arrow-right-02',
      arrowUp: 'hugeicons:arrow-up-02',
      caution: 'hugeicons:alert-circle',
      check: 'hugeicons:tick-02',
      chevronDoubleLeft: 'hugeicons:arrow-left-double',
      chevronDoubleRight: 'hugeicons:arrow-right-double',
      chevronDown: 'hugeicons:arrow-down-01',
      chevronLeft: 'hugeicons:arrow-left-01',
      chevronRight: 'hugeicons:arrow-right-01',
      chevronUp: 'hugeicons:arrow-up-01',
      close: 'hugeicons:cancel-01',
      copy: 'hugeicons:copy-01',
      copyCheck: 'hugeicons:task-done-01',
      dark: 'hugeicons:moon-02',
      drag: 'hugeicons:drag-drop-vertical',
      edit: 'hugeicons:pencil-edit-01',
      ellipsis: 'hugeicons:more-horizontal',
      error: 'hugeicons:cancel-circle',
      external: 'hugeicons:arrow-up-right-01',
      eye: 'hugeicons:view',
      eyeOff: 'hugeicons:view-off-slash',
      file: 'hugeicons:file-01',
      folder: 'hugeicons:folder-01',
      folderOpen: 'hugeicons:folder-open',
      hash: 'hugeicons:hashtag',
      info: 'hugeicons:information-circle',
      light: 'hugeicons:sun-03',
      loading: 'hugeicons:loading-03',
      menu: 'hugeicons:menu-01',
      minus: 'hugeicons:minus-sign',
      panelClose: 'hugeicons:panel-left-close',
      panelOpen: 'hugeicons:panel-left-open',
      plus: 'hugeicons:plus-sign',
      reload: 'hugeicons:reload',
      search: 'hugeicons:search-01',
      stop: 'hugeicons:stop',
      star: 'hugeicons:star',
      success: 'hugeicons:checkmark-circle-02',
      system: 'hugeicons:computer',
      tip: 'hugeicons:bulb',
      trash: 'hugeicons:delete-02',
      upload: 'hugeicons:upload-04',
      warning: 'hugeicons:alert-02'
    },
    button: {
      slots: {
        base: 'rounded-full'
      },
      variants: {
        size: {
          xl: {
            base: 'h-12 px-7'
          }
        }
      },
      compoundVariants: [
        { variant: 'link', class: 'p-0' }
      ]
    },
    badge: {
      slots: {
        base: 'rounded-full px-2 py-0.5 font-medium'
      }
    },
    card: {
      slots: {
        root: 'rounded-xl',
        header: 'px-5 py-4 sm:px-5',
        body: 'p-5 sm:p-5',
        footer: 'px-5 py-4 sm:px-5'
      },
      variants: {
        variant: {
          flush: {
            root: 'bg-default ring ring-default divide-y divide-default',
            body: 'p-0 sm:p-0'
          }
        }
      }
    },
    chip: {
      slots: {
        base: 'font-semibold'
      },
      variants: {
        size: {
          '3xl': 'h-4 min-w-4 px-1 text-[10px]'
        }
      }
    },
    dashboardNavbar: {
      slots: {
        root: 'bg-default'
      }
    },
    dashboardSearchButton: {
      slots: {
        base: 'font-normal text-muted',
        trailing: 'sm:flex'
      }
    },
    dashboardSidebar: {
      slots: {
        root: 'bg-default',
        body: 'px-3',
        footer: 'px-3 pb-4',
        content: 'max-w-72'
      }
    },
    input: {
      slots: {
        base: 'rounded-xl border-default/40 bg-elevated/50'
      }
    },
    navigationMenu: {
      slots: {
        label: 'px-3 font-medium text-muted',
        link: 'gap-3 before:rounded-lg',
        linkTrailingBadge: 'bg-transparent px-0 font-normal text-muted tabular-nums ring-0'
      },
      compoundVariants: [
        { orientation: 'vertical', collapsed: false, class: { link: 'px-3 py-2' } },
        { orientation: 'vertical', collapsed: true, class: { link: 'justify-center px-2 py-2' } },
        { variant: 'pill', active: false, class: { linkLeadingIcon: 'text-muted' } },
        { color: 'neutral', variant: 'pill', active: true, class: { linkLeadingIcon: 'text-primary group-data-[state=open]:text-primary' } }
      ]
    },
    table: {
      slots: {
        th: 'px-4 py-3 text-xs font-semibold text-muted uppercase tracking-wide text-left',
        td: 'px-4 py-3 text-sm text-default whitespace-nowrap'
      }
    },
    tabs: {
      slots: {
        list: 'rounded-full bg-muted ring ring-default',
        indicator: 'rounded-full',
        trigger: 'rounded-full data-[state=inactive]:text-toned'
      },
      compoundVariants: [
        { color: 'primary', variant: 'pill', class: { trigger: 'data-[state=active]:text-white' } }
      ]
    }
  }
})
