<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PackageResource\Pages;
use App\Models\Package;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class PackageResource extends Resource
{
    protected static ?string $model = Package::class;

    protected static ?string $navigationIcon = 'heroicon-o-tag';

    protected static ?string $navigationLabel = 'Packages';

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('id')
                ->label('Package ID')
                ->required()
                ->maxLength(64)
                ->unique(ignoreRecord: true)
                ->disabledOn('edit')
                ->helperText('Permanent identifier, cannot change after creation because existing bookings reference it.'),
            Forms\Components\TextInput::make('name')
                ->required()
                ->maxLength(255),
            Forms\Components\TextInput::make('subtitle')
                ->required()
                ->maxLength(255),
            Forms\Components\TextInput::make('category')
                ->maxLength(255),
            Forms\Components\TextInput::make('starting_price')
                ->label('Starting Price (AZN)')
                ->numeric()
                ->required()
                ->minValue(0),
            Forms\Components\TextInput::make('duration_hours')
                ->numeric()
                ->minValue(0),
            Forms\Components\Toggle::make('popular')
                ->label('Mark as "Most Popular"'),
            Forms\Components\Textarea::make('ideal_for')
                ->label('Ideal For')
                ->required()
                ->rows(2),
            Forms\Components\TagsInput::make('features')
                ->required(),
            Forms\Components\TagsInput::make('gifts'),
            Forms\Components\TagsInput::make('not_included')
                ->label('Not Included'),
            Forms\Components\TextInput::make('sort_order')
                ->numeric()
                ->default(0),
            Forms\Components\Toggle::make('is_active')
                ->label('Visible on website')
                ->default(true),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('id')->label('ID')->searchable(),
                Tables\Columns\TextColumn::make('name')->searchable(),
                Tables\Columns\TextColumn::make('category')->badge(),
                Tables\Columns\TextColumn::make('starting_price')->label('Price')->money('azn', true)->sortable(),
                Tables\Columns\IconColumn::make('popular')->boolean(),
                Tables\Columns\IconColumn::make('is_active')->label('Visible')->boolean(),
                Tables\Columns\TextColumn::make('sort_order')->sortable(),
            ])
            ->defaultSort('sort_order')
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListPackages::route('/'),
            'create' => Pages\CreatePackage::route('/create'),
            'edit' => Pages\EditPackage::route('/{record}/edit'),
        ];
    }
}
