import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://uheadless.nikcio.com",
	base: "/",
	integrations: [
		starlight({
			title: "Nikcio.UHeadless",
			description: "The easiest way to go headless in Umbraco using GraphQL",
			head: [
				{
					tag: "meta",
					attrs: {
						name: "google-site-verification",
						content: "aAvqHpzAD8nHnD8OBmwCTNlwzooPa89X_i_b6j3d7J8",
					},
				},
				{
					tag: "meta",
					attrs: {
						name: "robots",
						content: "index, follow",
					},
				},
				{
					tag: "meta",
					attrs: {
						name: "author",
						content: "Nikcio",
					},
				},
				{
					tag: "meta",
					attrs: {
						name: "keywords",
						content:
							"Nikcio.UHeadless, headless, Umbraco, GraphQL, content management system, CMS, API",
					},
				},
				{
					tag: "meta",
					attrs: {
						property: "og:locale",
						content: "en_US",
					},
				},
				{
					tag: "meta",
					attrs: {
						property: "og:site_name",
						content: "Nikcio.UHeadless",
					},
				},
			],
			social: [
				{
					icon: "github",
					label: "Github",
					href: "https://github.com/nikcio/nikcio.uheadless/",
				},
			],
			editLink: {
				baseUrl: "https://github.com/nikcio/Nikcio.UHeadless/tree/",
			},
			sidebar: [
				{
					label: "Welcome",
					items: [
						{ label: "Overview", link: "/overview/" },
						{ label: "Version 13", link: "/v13/start/" },
					],
				},
				{
					label: "Fundamentals",
					items: [
						{
							label: "Getting started",
							link: "v13/fundamentals/getting-started/",
						},
						{ label: "Security", link: "v13/fundamentals/security/" },
						{
							label: "Querying",
							collapsed: true,
							items: [
								{
									label: "Content",
									link: "v13/fundamentals/querying/content/",
								},
								{ label: "Media", link: "v13/fundamentals/querying/media/" },
								{
									label: "Members",
									link: "v13/fundamentals/querying/members/",
								},
								{
									label: "Properties",
									link: "v13/fundamentals/querying/properties/",
								},
							],
						},
					],
				},
				{
					label: "Extending",
					items: [
						{ label: "Content", link: "v13/extending/content/" },
						{ label: "Media", link: "v13/extending/media/" },
						{ label: "Member", link: "v13/extending/member/" },
						{
							label: "Properties",
							collapsed: true,
							items: [
								{
									label: "Overview",
									link: "v13/extending/properties/overview/",
								},
								{
									label: "Rich text",
									link: "v13/extending/properties/rich-text/",
								},
								{
									label: "Media picker",
									link: "v13/extending/properties/media-picker/",
								},
								{
									label: "Block list",
									link: "v13/extending/properties/block-list/",
								},
								{
									label: "Custom editor",
									link: "v13/extending/properties/custom-editor/",
								},
							],
						},
					],
				},
				{
					label: "Reference",
					items: [
						{ label: "Options", link: "v13/reference/options/" },
						{
							label: "Endpoint options",
							link: "v13/reference/endpoint-options/",
						},
						{ label: "Content", link: "v13/reference/content/" },
						{ label: "Media", link: "v13/reference/media/" },
						{ label: "Member", link: "v13/reference/member/" },
						{ label: "Member", link: "v13/reference/properties/" },
					],
				},
				{
					label: "Older versions",
					collapsed: true,
					items: [
						{
							label: "Version 12",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v12/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v12/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v12/fundamentals/security/" },
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v12/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v12/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v12/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v12/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v12/extending/content/" },
										{ label: "Media", link: "v12/extending/media/" },
										{ label: "Member", link: "v12/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v12/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v12/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v12/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v12/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v12/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v12/reference/options/" },
										{
											label: "Endpoint options",
											link: "v12/reference/endpoint-options/",
										},
										{ label: "Content", link: "v12/reference/content/" },
										{ label: "Media", link: "v12/reference/media/" },
										{ label: "Member", link: "v12/reference/member/" },
										{ label: "Member", link: "v12/reference/properties/" },
									],
								},
							],
						},
						{
							label: "Version 11",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v11/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v11/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v11/fundamentals/security/" },
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v11/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v11/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v11/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v11/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v11/extending/content/" },
										{ label: "Media", link: "v11/extending/media/" },
										{ label: "Member", link: "v11/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v11/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v11/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v11/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v11/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v11/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v11/reference/options/" },
										{
											label: "Endpoint options",
											link: "v11/reference/endpoint-options/",
										},
										{ label: "Content", link: "v11/reference/content/" },
										{ label: "Media", link: "v11/reference/media/" },
										{ label: "Member", link: "v11/reference/member/" },
										{ label: "Member", link: "v11/reference/properties/" },
									],
								},
							],
						},
						{
							label: "Version 10",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v10/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v10/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v10/fundamentals/security/" },
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v10/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v10/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v10/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v10/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v10/extending/content/" },
										{ label: "Media", link: "v10/extending/media/" },
										{ label: "Member", link: "v10/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v10/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v10/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v10/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v10/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v10/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v10/reference/options/" },
										{
											label: "Endpoint options",
											link: "v10/reference/endpoint-options/",
										},
										{ label: "Content", link: "v10/reference/content/" },
										{ label: "Media", link: "v10/reference/media/" },
										{ label: "Member", link: "v10/reference/member/" },
										{ label: "Member", link: "v10/reference/properties/" },
									],
								},
							],
						},
						{
							label: "Version 9",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v9/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v9/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v9/fundamentals/security/" },
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v9/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v9/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v9/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v9/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v9/extending/content/" },
										{ label: "Media", link: "v9/extending/media/" },
										{ label: "Member", link: "v9/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v9/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v9/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v9/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v9/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v9/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v9/reference/options/" },
										{
											label: "Endpoint options",
											link: "v9/reference/endpoint-options/",
										},
										{ label: "Content", link: "v9/reference/content/" },
										{ label: "Media", link: "v9/reference/media/" },
										{ label: "Member", link: "v9/reference/member/" },
										{ label: "Member", link: "v9/reference/properties/" },
									],
								},
							],
						},
						{
							label: "Version 8",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v8/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v8/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v8/fundamentals/security/" },
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v8/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v8/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v8/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v8/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v8/extending/content/" },
										{ label: "Media", link: "v8/extending/media/" },
										{ label: "Member", link: "v8/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v8/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v8/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v8/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v8/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v8/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v8/reference/options/" },
										{
											label: "Endpoint options",
											link: "v8/reference/endpoint-options/",
										},
										{ label: "Content", link: "v8/reference/content/" },
										{ label: "Media", link: "v8/reference/media/" },
										{ label: "Member", link: "v8/reference/member/" },
										{ label: "Member", link: "v8/reference/properties/" },
									],
								},
							],
						},
						{
							label: "Version 7",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v7/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v7/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v7/fundamentals/security/" },
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v7/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v7/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v7/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v7/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v7/extending/content/" },
										{ label: "Media", link: "v7/extending/media/" },
										{ label: "Member", link: "v7/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v7/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v7/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v7/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v7/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v7/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v7/reference/options/" },
										{
											label: "Endpoint options",
											link: "v7/reference/endpoint-options/",
										},
										{ label: "Content", link: "v7/reference/content/" },
										{ label: "Media", link: "v7/reference/media/" },
										{ label: "Member", link: "v7/reference/member/" },
										{ label: "Member", link: "v7/reference/properties/" },
									],
								},
							],
						},
						{
							label: "Version 6",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v6/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v6/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v6/fundamentals/security/" },
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v6/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v6/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v6/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v6/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v6/extending/content/" },
										{ label: "Media", link: "v6/extending/media/" },
										{ label: "Member", link: "v6/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v6/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v6/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v6/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v6/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v6/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v6/reference/options/" },
										{
											label: "Endpoint options",
											link: "v6/reference/endpoint-options/",
										},
										{ label: "Content", link: "v6/reference/content/" },
										{ label: "Media", link: "v6/reference/media/" },
										{ label: "Member", link: "v6/reference/member/" },
										{ label: "Member", link: "v6/reference/properties/" },
									],
								},
							],
						},
						{
							label: "Version 5",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v5/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v5/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v5/fundamentals/security/" },
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v5/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v5/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v5/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v5/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v5/extending/content/" },
										{ label: "Media", link: "v5/extending/media/" },
										{ label: "Member", link: "v5/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v5/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v5/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v5/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v5/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v5/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v5/reference/options/" },
										{
											label: "Endpoint options",
											link: "v5/reference/endpoint-options/",
										},
										{ label: "Content", link: "v5/reference/content/" },
										{ label: "Media", link: "v5/reference/media/" },
										{ label: "Member", link: "v5/reference/member/" },
										{ label: "Member", link: "v5/reference/properties/" },
									],
								},
							],
						},
						{
							label: "Version 4",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v4/start/" },
								{
									label: "Fundamentals",
									items: [
										{
											label: "Getting started",
											link: "v4/fundamentals/getting-started/",
										},
										{ label: "Security", link: "v4/fundamentals/security/" },
										{
											label: "Extend UHeadless",
											link: "v4/fundamentals/extend-uheadless/",
										},
										{
											label: "Querying",
											collapsed: true,
											items: [
												{
													label: "Content",
													link: "v4/fundamentals/querying/content/",
												},
												{
													label: "Media",
													link: "v4/fundamentals/querying/media/",
												},
												{
													label: "Members",
													link: "v4/fundamentals/querying/members/",
												},
												{
													label: "Properties",
													link: "v4/fundamentals/querying/properties/",
												},
											],
										},
									],
								},
								{
									label: "Extending",
									items: [
										{ label: "Content", link: "v4/extending/content/" },
										{ label: "Media", link: "v4/extending/media/" },
										{ label: "Member", link: "v4/extending/member/" },
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Overview",
													link: "v4/extending/properties/overview/",
												},
												{
													label: "Rich text",
													link: "v4/extending/properties/rich-text/",
												},
												{
													label: "Media picker",
													link: "v4/extending/properties/media-picker/",
												},
												{
													label: "Block list",
													link: "v4/extending/properties/block-list/",
												},
												{
													label: "Custom editor",
													link: "v4/extending/properties/custom-editor/",
												},
											],
										},
									],
								},
								{
									label: "Reference",
									items: [
										{ label: "Options", link: "v4/reference/options/" },
										{
											label: "Endpoint options",
											link: "v4/reference/endpoint-options/",
										},
										{
											label: "Paging options",
											link: "v4/reference/paging-options/",
										},
										{
											label: "Content",
											collapsed: true,
											items: [
												{
													label: "Content Reference",
													link: "v4/reference/content/overview/",
												},
												{
													label: "Content Bases",
													link: "v4/reference/content/bases/",
												},
												{
													label: "Content Basics",
													link: "v4/reference/content/basics/",
												},
											],
										},
										{
											label: "Media",
											collapsed: true,
											items: [
												{
													label: "Media Reference",
													link: "v4/reference/media/overview/",
												},
												{
													label: "Media Bases",
													link: "v4/reference/media/bases/",
												},
												{
													label: "Media Basics",
													link: "v4/reference/media/basics/",
												},
											],
										},
										{
											label: "Members",
											collapsed: true,
											items: [
												{
													label: "Members Reference",
													link: "v4/reference/members/overview/",
												},
												{
													label: "Members Bases",
													link: "v4/reference/members/bases/",
												},
												{
													label: "Members Basics",
													link: "v4/reference/members/basics/",
												},
											],
										},
										{
											label: "Properties",
											collapsed: true,
											items: [
												{
													label: "Properties Reference",
													link: "v4/reference/properties/overview/",
												},
												{
													label: "Properties Bases",
													link: "v4/reference/properties/bases/",
												},
												{
													label: "Properties Basics",
													link: "v4/reference/properties/basics/",
												},
											],
										},
									],
								},
							],
						},
						{
							label: "Version 3",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v3/start/" },
								{ label: "Installation", link: "/v3/installation/" },
								{ label: "Options", link: "/v3/options/" },
								{
									label: "Content",
									items: [
										{ label: "Bases", link: "/v3/content/bases/" },
										{ label: "Basics", link: "/v3/content/basics/" },
										{
											label: "Extend existing content",
											link: "/v3/content/extendexisting/",
										},
										{
											label:
												"Extend existing content with public access settings",
											link: "/v3/content/extendexistingpublicaccess/",
										},
									],
								},
								{
									label: "Content queries",
									items: [
										{
											label: "Get content by absoulte route",
											link: "/v3/contentqueries/getcontentbyabsoluteroute/",
										},
										{
											label: "Get content by id with variables",
											link: "/v3/contentqueries/getcontentbyidwithvariables/",
										},
										{
											label: "Get content by tag",
											link: "/v3/contentqueries/getcontentbytag/",
										},
									],
								},
								{
									label: "Other packages",
									items: [
										{
											label: "How to use a extending package",
											link: "/v3/otherpackages/howtouseaextendingpackage/",
										},
									],
								},
								{
									label: "Property values",
									items: [
										{ label: "Bases", link: "/v3/propertyvalues/bases/" },
										{ label: "Basics", link: "/v3/propertyvalues/basics/" },
										{
											label: "Extend block list",
											link: "/v3/propertyvalues/extendblocklist/",
										},
										{
											label: "Extend simple editor",
											link: "/v3/propertyvalues/extendexistingsimple/",
										},
										{
											label: "Extend media picker",
											link: "/v3/propertyvalues/extendmediapicker/",
										},
										{
											label: "Create new property value",
											link: "/v3/propertyvalues/newvalue/",
										},
										{
											label: "Unsupported editors",
											link: "/v3/propertyvalues/unsupported/",
										},
									],
								},
								{
									label: "Querying",
									items: [
										{ label: "Properties", link: "/v3/querying/properties/" },
									],
								},
								{
									label: "Server options",
									items: [
										{
											label: "Disable UI",
											link: "/v3/serveroptions/disableui/",
										},
									],
								},
							],
						},
						{
							label: "Version 2",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v2/start/" },
								{ label: "Installation", link: "/v2/installation/" },
								{ label: "Options", link: "/v2/options/" },
								{
									label: "Content",
									items: [
										{ label: "Bases", link: "/v2/content/bases/" },
										{ label: "Basics", link: "/v2/content/basics/" },
										{
											label: "Extend existing content",
											link: "/v2/content/extendexisting/",
										},
									],
								},
								{
									label: "Content queries",
									items: [
										{
											label: "Get content by absoulte route",
											link: "/v2/contentqueries/getcontentbyabsoluteroute/",
										},
									],
								},
								{
									label: "Property values",
									items: [
										{ label: "Bases", link: "/v2/propertyvalues/bases/" },
										{ label: "Basics", link: "/v2/propertyvalues/basics/" },
										{
											label: "Extend block list",
											link: "/v2/propertyvalues/extendblocklist/",
										},
										{
											label: "Extend simple editor",
											link: "/v2/propertyvalues/extendexistingsimple/",
										},
										{
											label: "Extend media picker",
											link: "/v2/propertyvalues/extendmediapicker/",
										},
										{
											label: "Create new property value",
											link: "/v2/propertyvalues/newvalue/",
										},
									],
								},
							],
						},
						{
							label: "Version 1",
							collapsed: true,
							items: [
								{ label: "Overview", link: "/v1/start/" },
								{
									label: "Content models",
									items: [
										{
											label: "Edit content models",
											link: "/v1/contentmodels/editcontentmodels/",
										},
									],
								},
								{
									label: "Property values",
									items: [
										{
											label: "Edit property values",
											link: "/v1/propertyvalues/editpropertyvalues/",
										},
									],
								},
							],
						},
					],
				},
			],
		}),
	],
});
