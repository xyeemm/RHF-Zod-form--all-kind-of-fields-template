import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
	InputGroup,
	InputGroupAddon,
	InputGroupText,
	InputGroupTextarea,
} from '@/components/ui/input-group'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { ChevronDownIcon } from 'lucide-react'
import { useState } from 'react'

const formSchema = z.object({
	title: z
		.string()
		.nonempty('Bug title is required.')
		.min(5, 'Bug title must be at least 5 characters.')
		.max(32, 'Bug title must be at most 32 characters.'),
	description: z
		.string()
		.min(20, 'Description must be at least 20 characters.')
		.max(100, 'Description must be at most 100 characters.'),
	email: z.email('Invalid email address.'),
	country: z.string().min(2, 'Country must be at least 2 characters.'),
	date: z.date().min(1, {
		message: 'Date must be in the future.',
	}),
	time: z.string().min(2, 'Time must be at least 2 characters.'),
	isGift: z.boolean(),
	terms: z.boolean().refine((val) => val === true, {
		message: 'You must accept the terms and conditions.',
	}),
	address: z.object({
		street: z.string().min(2, 'Street must be at least 2 characters.'),
		city: z.string().min(2, 'City must be at least 2 characters.'),
		state: z.string().min(2, 'State must be at least 2 characters.'),
		zip: z.number().min(3, 'ZIP code must be at least 5 characters.'),
	}),
	prefrences: z.object({
		likes: z.array(z.string().min(2).max(100)),
		// dislikes: z.array(z.string().min(2).max(100)),
	}),
	gender: z.enum(['male', 'female', 'other']),
	order: z.object({
		customer: z.object({
			name: z.string().min(2, 'Name must be at least 2 characters.'),
			email: z.email('Invalid email address.'),
			phone: z.string().min(10, 'Phone number must be at least 10 characters.'),
			address: z.object({
				street: z.string(),
				city: z.string().min(2, 'City must be at least 2 characters.'),
				state: z.string().min(2, 'State must be at least 2 characters.'),
				zip: z.number().min(3, 'ZIP code must be at least 5 characters.'),
			}),
		}),
	}),
})

export default function Home() {
	const [open, setOpen] = useState(false)
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			title: '',
			description: '',
			email: '',
			country: '',
			date: new Date(),
			time: '',
			isGift: false,
			terms: false,
			address: {
				street: '',
				city: '',
				state: '',
				zip: 0,
			},
			prefrences: {
				likes: [],
				// dislikes: [],
			},
			gender: 'male',
			order: {
				customer: {
					name: '',
					email: '',
					phone: '',
					address: {
						street: '',
						city: '',
						state: '',
						zip: 0,
					},
				},
			},
		},
	})

	function onSubmit(data: z.infer<typeof formSchema>) {
		console.log("ERRORS:", form.formState.errors)
		alert(JSON.stringify(data))
		toast('You submitted the following values:', {
			description: (
				<pre className='mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground'>
					<code>{JSON.stringify(data, null, 2)}</code>
				</pre>
			),
			position: 'bottom-right',
			classNames: {
				content: 'flex flex-col gap-2',
			},
			style: {
				'--border-radius': 'calc(var(--radius)  + 4px)',
			} as React.CSSProperties,
		})
	}
	const likeOptions = ['React', 'TypeScript', 'JavaScript', 'CSS']

	return (
		<Card className='w-full sm:max-w-md'>
			<CardHeader>
				<CardTitle>Bug Report</CardTitle>
				<CardDescription>
					Help us improve by reporting bugs you encounter.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form
					id='form-rhf-demo'
					onSubmit={form.handleSubmit(onSubmit, (errors) => {
						console.log('Validation Errors:', errors)
						toast('Validation failed', {
							description: (
								<pre className='mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground'>
									<code>{JSON.stringify(errors, null, 2)}</code>
								</pre>
							),
							position: 'bottom-right',
							classNames: {
								content: 'flex flex-col gap-2',
							},
							style: {
								'--border-radius': 'calc(var(--radius)  + 4px)',
							} as React.CSSProperties,
						})
					})}
				>
					<FieldGroup>
						<Controller
							name='title'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor='form-rhf-demo-title'>
										Bug Title
									</FieldLabel>
									<Input
										{...field}
										id='form-rhf-demo-title'
										aria-invalid={fieldState.invalid}
										placeholder='Login button not working on mobile'
										autoComplete='off'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='description'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor='form-rhf-demo-description'>
										Description
									</FieldLabel>
									<InputGroup>
										<InputGroupTextarea
											{...field}
											id='form-rhf-demo-description'
											placeholder="I'm having an issue with the login button on mobile."
											rows={6}
											className='min-h-24 resize-none'
											aria-invalid={fieldState.invalid}
										/>
										<InputGroupAddon align='block-end'>
											<InputGroupText className='tabular-nums'>
												{field.value.length}/100 characters
											</InputGroupText>
										</InputGroupAddon>
									</InputGroup>
									<FieldDescription>
										Include steps to reproduce, expected behavior, and what
										actually happened.
									</FieldDescription>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='email'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor='form-rhf-demo-email'>Email</FieldLabel>
									<Input
										{...field}
										id='form-rhf-demo-email'
										aria-invalid={fieldState.invalid}
										placeholder='you@example.com'
										autoComplete='off'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='gender'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor='form-rhf-demo-gender'>Gender</FieldLabel>
									<Select value={field.value} onValueChange={field.onChange}>
										<SelectTrigger>
											<SelectValue placeholder='Select your gender' />
										</SelectTrigger>

										<SelectContent>
											<SelectItem value='male'>Male</SelectItem>
											<SelectItem value='female'>Female</SelectItem>
											<SelectItem value='other'>Other</SelectItem>
										</SelectContent>
									</Select>

									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='prefrences.likes'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field>
									<FieldLabel>Likes</FieldLabel>

									<div className='flex flex-col gap-2'>
										{likeOptions.map((item) => (
											<label key={item} className='flex items-center gap-2'>
												<Checkbox
													checked={
														Array.isArray(field.value) &&
														field.value.includes(item)
													}
													onCheckedChange={(checked) => {
														if (checked) {
															field.onChange([
																...(Array.isArray(field.value)
																	? field.value
																	: []),
																item,
															])
														} else {
															field.onChange(
																Array.isArray(field.value)
																	? field.value.filter((v) => v !== item)
																	: [],
															)
														}
													}}
													id={`like-${item}`}
												/>
												<span>{item}</span>
											</label>
										))}
									</div>

									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='country'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Country</FieldLabel>

									<Select value={field.value} onValueChange={field.onChange}>
										<SelectTrigger>
											<SelectValue placeholder='Select a country' />
										</SelectTrigger>

										<SelectContent>
											<SelectItem value='pk'>Pakistan</SelectItem>
											<SelectItem value='us'>United States</SelectItem>
											<SelectItem value='uk'>United Kingdom</SelectItem>
										</SelectContent>
									</Select>

									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Field>
							<FieldLabel>Address</FieldLabel>
							<FieldGroup>
								<Controller
									name='address.street'
									control={form.control}
									render={({ field, fieldState }) => (
										<Field data-invalid={fieldState.invalid}>
											<FieldLabel
												className='text-slate-500 ml-3'
												htmlFor='form-rhf-demo-address-street'
											>
												Street
											</FieldLabel>
											<Input
												{...field}
												id='form-rhf-demo-address-street'
												placeholder='123 Main St'
												aria-invalid={fieldState.invalid}
											/>
											{fieldState.invalid && (
												<FieldError errors={[fieldState.error]} />
											)}
										</Field>
									)}
								/>
								<Controller
									name='address.city'
									control={form.control}
									render={({ field, fieldState }) => (
										<Field data-invalid={fieldState.invalid}>
											<FieldLabel
												className='text-slate-500 ml-3'
												htmlFor='form-rhf-demo-address-city'
											>
												City
											</FieldLabel>
											<Input
												{...field}
												id='form-rhf-demo-address-city'
												placeholder='Anytown'
												aria-invalid={fieldState.invalid}
											/>
											{fieldState.invalid && (
												<FieldError errors={[fieldState.error]} />
											)}
										</Field>
									)}
								/>
								<Controller
									name='address.state'
									control={form.control}
									render={({ field, fieldState }) => (
										<Field data-invalid={fieldState.invalid}>
											<FieldLabel
												className='text-slate-500 ml-3'
												htmlFor='form-rhf-demo-address-state'
											>
												State
											</FieldLabel>
											<Input
												{...field}
												id='form-rhf-demo-address-state'
												placeholder='CA'
												aria-invalid={fieldState.invalid}
											/>
											{fieldState.invalid && (
												<FieldError errors={[fieldState.error]} />
											)}
										</Field>
									)}
								/>
								<Controller
									name='address.zip'
									control={form.control}
									render={({ field, fieldState }) => (
										<Field data-invalid={fieldState.invalid}>
											<FieldLabel
												className='ml-3 text-slate-500'
												htmlFor='form-rhf-demo-address-zip'
											>
												ZIP
											</FieldLabel>
											<Input
												value={field.value}
												onChange={(e) => field.onChange(Number(e.target.value))}
												id='form-rhf-demo-address-zip'
												type='number'
												placeholder='12345'
												aria-invalid={fieldState.invalid}
											/>
											{fieldState.invalid && (
												<FieldError errors={[fieldState.error]} />
											)}
										</Field>
									)}
								/>
							</FieldGroup>
						</Field>
						<Controller
							name='date'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Date</FieldLabel>
									<Popover
										aria-invalid={fieldState.invalid}
										open={open}
										onOpenChange={setOpen}
									>
										<PopoverTrigger asChild>
											<Button
												variant='outline'
												className='w-32 justify-between font-normal'
												type='button'
											>
												{field.value
													? field.value.toLocaleDateString()
													: 'Select date'}
												<ChevronDownIcon />
											</Button>
										</PopoverTrigger>
										<PopoverContent
											className='w-auto overflow-hidden p-0'
											align='start'
										>
											<Calendar
												mode='single'
												selected={field.value}
												captionLayout='dropdown'
												defaultMonth={field.value}
												onSelect={(date) => {
													field.onChange(date)
													setOpen(false)
												}}
											/>
										</PopoverContent>
									</Popover>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='time'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field>
									<FieldLabel>Time</FieldLabel>
									<Input
										aria-invalid={fieldState.invalid}
										type='time'
										step='1'
										{...field}
										className='appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='isGift'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<div className='flex items-center space-x-2'>
										<Switch
											checked={field.value}
											onCheckedChange={field.onChange}
											id='form-rhf-demo-isGift'
											aria-invalid={fieldState.invalid}
										/>
										<FieldLabel
											htmlFor='form-rhf-demo-isGift'
											className='cursor-pointer mb-0'
										>
											I would like to receive a gift
										</FieldLabel>
									</div>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='terms'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<div className='flex items-center space-x-2'>
										<Checkbox
											checked={field.value}
											onCheckedChange={field.onChange}
											id='form-rhf-demo-terms'
											aria-invalid={fieldState.invalid}
										/>
										<FieldLabel
											htmlFor='form-rhf-demo-terms'
											className='cursor-pointer mb-0'
										>
											Terms and Conditions
										</FieldLabel>
									</div>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<h1>Order details Nesting</h1>
						<Controller
							name='order.customer.name'
							control={form.control}
							render={({ field, fieldState }) => (
								console.log('VALUE:', field.value, typeof field.value),
								(
									<Field data-invalid={fieldState.invalid}>
										<FieldLabel>Name</FieldLabel>
										<Input
											aria-invalid={fieldState.invalid}
											{...field}
											className='appearance-none bg-background'
										/>
										{fieldState.invalid && (
											<FieldError errors={[fieldState.error]} />
										)}
									</Field>
								)
							)}
						/>
						<Controller
							name='order.customer.email'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Email</FieldLabel>
									<Input
										aria-invalid={fieldState.invalid}
										{...field}
										className='appearance-none bg-background'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='order.customer.phone'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Phone</FieldLabel>
									<Input
										aria-invalid={fieldState.invalid}
										{...field}
										className='appearance-none bg-background'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='order.customer.address.city'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>City</FieldLabel>
									<Input
										aria-invalid={fieldState.invalid}
										{...field}
										className='appearance-none bg-background'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='order.customer.address.state'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>State</FieldLabel>
									<Input
										aria-invalid={fieldState.invalid}
										{...field}
										className='appearance-none bg-background'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
						<Controller
							name='order.customer.address.zip'
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Zip Code</FieldLabel>
									<Input
									type='number'
										aria-invalid={fieldState.invalid}
										value={field.value}
										onChange={(e) => field.onChange(Number(e.target.value))}
										className='appearance-none bg-background'
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						/>
					</FieldGroup>
				</form>
			</CardContent>
			<CardFooter>
				<Field orientation='horizontal'>
					<Button type='submit' form='form-rhf-demo'>
						Submit
					</Button>
				</Field>
			</CardFooter>
		</Card>
	)
}
