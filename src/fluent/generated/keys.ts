import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'aiux-color-swatch|portal-test-prototype': {
                        table: 'sys_aix_color_swatch'
                        id: 'cff2c18891033daeaeb02c459111920a'
                    }
                    'aiux-experience-page-rel|x-snc-portal-test-home-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: '169b258d50398123fc848fc9a7ba5646'
                    }
                    'aiux-experience-page-rel|x-snc-portal-test-incidents-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: '97e44ea0c0fec52f5ea9a3d621391d38'
                    }
                    'aiux-experience-prop|appHeadCss': {
                        table: 'sys_aix_experience_properties'
                        id: 'fdf031faa2b68a8d3752aa413c55b54e'
                    }
                    'aiux-experience-prop|appPlatform': {
                        table: 'sys_aix_experience_properties'
                        id: 'cf6c09ff210942d30eae88ec677208f2'
                    }
                    'aiux-experience-prop|appTailwindCss': {
                        table: 'sys_aix_experience_properties'
                        id: '38aefe7dfa8eef83b7b6d8ea53e84d97'
                    }
                    'aiux-experience|portal-test-prototype': {
                        table: 'sys_aix_experience'
                        id: '5172c596bbfb3dc2984560afb58c2478'
                    }
                    'aiux-layout-widget|lifecycle': {
                        table: 'sys_aix_widget'
                        id: '570ae54f382f45fe2bf90012550d3edb'
                    }
                    'aiux-page-widget|x-snc-portal-test-home-page': {
                        table: 'sys_aix_widget'
                        id: 'b2db0d7052347b08e1527a45f916196d'
                    }
                    'aiux-page-widget|x-snc-portal-test-incidents-page': {
                        table: 'sys_aix_widget'
                        id: 'bb75478c32c6307aa9176a88281b5a41'
                    }
                    'aiux-page|x-snc-portal-test-home-page': {
                        table: 'sys_aix_page'
                        id: '2ba00d05bd3ba8c82a51026ffb3ae524'
                    }
                    'aiux-page|x-snc-portal-test-incidents-page': {
                        table: 'sys_aix_page'
                        id: 'e45cd7e355930eefaaa0f0043dd48f62'
                    }
                    'aiux-project|x_snc_portal_test_portal_test_prototype': {
                        table: 'sys_aix_project'
                        id: '79166ee92031bddd4bcd508e23d31675'
                    }
                    'aiux-theme|portal-test-prototype': {
                        table: 'sys_aix_theme'
                        id: '187896937112e578048fa3cf2b88f087'
                    }
                    'aiux-widget|aiux-hello-world': {
                        table: 'sys_aix_widget'
                        id: '8a12b213d2c67d29d0a2593ca495dfb3'
                    }
                    'aiux-widget|aiux-studio-preview': {
                        table: 'sys_aix_widget'
                        id: '9213eec830c27adf205587b98a497587'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '2a45dcea94fc4c5687d6027705e66027'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '63270e1a97994fc2a4231404149a1e0f'
                    }
                    'sys-analytics-app|portal-test-prototype': {
                        table: 'sys_analytics_app'
                        id: '51f974f50a30a141f17517fda569f811'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact'
                        id: '364f4ccc755948ccb94f3728a2d82152'
                        key: {
                            name: 'aiux-source 79166ee92031bddd4bcd508e23d31675'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e8b446b4182e49be82845ec4b32cefee'
                        key: {
                            application_file: '79166ee92031bddd4bcd508e23d31675'
                            source_artifact: '364f4ccc755948ccb94f3728a2d82152'
                        }
                    },
                ]
            }
        }
    }
}
